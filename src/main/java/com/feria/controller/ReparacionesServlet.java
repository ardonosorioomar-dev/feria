package com.feria.controller;

import com.feria.dao.ReparacionDAO;
import com.feria.dao.jdbc.ReparacionDAOJdbc;
import com.feria.model.Reparacion;
import com.feria.model.Usuario;
import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;

/**
 * GET /api/reparaciones -> lista las órdenes (el personal ve todas; un cliente, solo las suyas).
 * POST /api/reparaciones -> registra una orden nueva a nombre del usuario con sesión.
 * Las dos rutas exigen haber iniciado sesión.
 */
@WebServlet("/api/reparaciones")
public class ReparacionesServlet extends HttpServlet {

    private final ReparacionDAO dao = new ReparacionDAOJdbc();
    private final Gson gson = new Gson();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        Usuario u = AuthServlet.usuarioActual(req);
        if (u == null) { sinSesion(resp); return; }
        try {
            responder(resp, 200, gson.toJson(dao.listar(u.esPersonal() ? null : u.getId())));
        } catch (Exception e) {
            error(resp, e);
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.setCharacterEncoding("UTF-8");
        Usuario u = AuthServlet.usuarioActual(req);
        if (u == null) { sinSesion(resp); return; }
        try {
            Reparacion r = gson.fromJson(req.getReader(), Reparacion.class);
            if (r == null || vacio(r.getClient()) || vacio(r.getModel()) || vacio(r.getProblem())) {
                responder(resp, 400, gson.toJson(Map.of("error", "Faltan datos: cliente, modelo y problema son obligatorios")));
                return;
            }
            responder(resp, 201, gson.toJson(dao.registrar(r, u.getId())));
        } catch (Exception e) {
            error(resp, e);
        }
    }

    private void sinSesion(HttpServletResponse resp) throws IOException {
        responder(resp, 401, gson.toJson(Map.of("error", "Debes iniciar sesión")));
    }

    private boolean vacio(String s) {
        return s == null || s.isBlank();
    }

    private void error(HttpServletResponse resp, Exception e) throws IOException {
        getServletContext().log("Error en /api/reparaciones", e);
        e.printStackTrace();
        responder(resp, 500, gson.toJson(Map.of("error", "No se pudo completar la operación con la base de datos")));
    }

    private void responder(HttpServletResponse resp, int codigo, String json) throws IOException {
        resp.setStatus(codigo);
        resp.setContentType("application/json;charset=UTF-8");
        resp.getWriter().write(json);
    }
}
