package com.feria.controller;

import com.feria.dao.UsuarioDAO;
import com.feria.dao.jdbc.UsuarioDAOJdbc;
import com.feria.model.Usuario;
import com.feria.util.Seguridad;
import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * POST /api/auth/registro  -> crea una cuenta nueva (rol CLIENTE) y abre sesión
 * POST /api/auth/login     -> inicia sesión (correo o usuario + contraseña)
 * POST /api/auth/logout    -> cierra sesión
 * GET  /api/auth/sesion    -> dice quién tiene la sesión abierta
 */
@WebServlet("/api/auth/*")
public class AuthServlet extends HttpServlet {

    public static final String ATRIBUTO_USUARIO = "usuario";
    private static final Pattern CORREO = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");

    private final UsuarioDAO dao = new UsuarioDAOJdbc();
    private final Gson gson = new Gson();

    /** Datos que llegan desde el formulario. */
    private static class Datos {
        String nombre;
        String correo;
        String password;
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        if ("/sesion".equals(req.getPathInfo())) {
            Usuario u = usuarioActual(req);
            responder(resp, 200, gson.toJson(u == null ? Map.of("autenticado", false) : datosSesion(u)));
        } else {
            responder(resp, 404, gson.toJson(Map.of("error", "Ruta no encontrada")));
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.setCharacterEncoding("UTF-8");
        String ruta = req.getPathInfo() == null ? "" : req.getPathInfo();
        try {
            switch (ruta) {
                case "/registro" -> registrar(req, resp);
                case "/login" -> iniciarSesion(req, resp);
                case "/logout" -> {
                    HttpSession s = req.getSession(false);
                    if (s != null) s.invalidate();
                    responder(resp, 200, gson.toJson(Map.of("autenticado", false)));
                }
                default -> responder(resp, 404, gson.toJson(Map.of("error", "Ruta no encontrada")));
            }
        } catch (Exception e) {
            getServletContext().log("Error en /api/auth" + ruta, e);
            e.printStackTrace();
            responder(resp, 500, gson.toJson(Map.of("error", "No se pudo completar la operación con la base de datos")));
        }
    }

    private void registrar(HttpServletRequest req, HttpServletResponse resp) throws Exception {
        Datos d = gson.fromJson(req.getReader(), Datos.class);
        if (d == null || vacio(d.nombre) || vacio(d.correo) || vacio(d.password)) {
            responder(resp, 400, gson.toJson(Map.of("error", "Completa nombre, correo y contraseña")));
            return;
        }
        String correo = d.correo.trim().toLowerCase();
        if (!CORREO.matcher(correo).matches()) {
            responder(resp, 400, gson.toJson(Map.of("error", "El correo no es válido")));
            return;
        }
        if (d.password.length() < 6) {
            responder(resp, 400, gson.toJson(Map.of("error", "La contraseña debe tener al menos 6 caracteres")));
            return;
        }
        if (dao.existeCorreo(correo)) {
            responder(resp, 409, gson.toJson(Map.of("error", "Ese correo ya está registrado")));
            return;
        }
        Usuario u = dao.registrar(d.nombre, correo, Seguridad.cifrar(d.password));
        abrirSesion(req, u);
        responder(resp, 201, gson.toJson(datosSesion(u)));
    }

    private void iniciarSesion(HttpServletRequest req, HttpServletResponse resp) throws Exception {
        Datos d = gson.fromJson(req.getReader(), Datos.class);
        if (d == null || vacio(d.correo) || vacio(d.password)) {
            responder(resp, 400, gson.toJson(Map.of("error", "Escribe tu correo o usuario y tu contraseña")));
            return;
        }
        Usuario u = dao.buscarPorLogin(d.correo.trim());
        boolean valido = u != null && "ACTIVO".equalsIgnoreCase(u.getEstado())
                && Seguridad.verificar(d.password, u.getContrasena());
        if (!valido) {
            responder(resp, 401, gson.toJson(Map.of("error", "Correo o contraseña incorrectos")));
            return;
        }
        // Usuarios del script con contraseña en texto plano: se cifra en su primer ingreso
        if (Seguridad.necesitaCifrado(u.getContrasena())) {
            dao.actualizarContrasena(u.getId(), Seguridad.cifrar(d.password));
        }
        abrirSesion(req, u);
        responder(resp, 200, gson.toJson(datosSesion(u)));
    }

    private void abrirSesion(HttpServletRequest req, Usuario u) {
        HttpSession s = req.getSession(true);
        req.changeSessionId();                 // evita la fijación de sesión
        u.setContrasena(null);                 // la contraseña no se queda en memoria de la sesión
        s.setAttribute(ATRIBUTO_USUARIO, u);
        s.setMaxInactiveInterval(2 * 60 * 60); // 2 horas sin actividad
    }

    /** Usuario con sesión abierta, o null. La usan también los demás servlets. */
    public static Usuario usuarioActual(HttpServletRequest req) {
        HttpSession s = req.getSession(false);
        return s == null ? null : (Usuario) s.getAttribute(ATRIBUTO_USUARIO);
    }

    private Map<String, Object> datosSesion(Usuario u) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("autenticado", true);
        m.put("nombre", u.getNombre());
        m.put("usuario", u.getUsuario());
        m.put("rol", u.getRol());
        return m;
    }

    private boolean vacio(String s) {
        return s == null || s.isBlank();
    }

    private void responder(HttpServletResponse resp, int codigo, String json) throws IOException {
        resp.setStatus(codigo);
        resp.setContentType("application/json;charset=UTF-8");
        resp.getWriter().write(json);
    }
}
