package com.feria.controller;

import com.feria.util.Conexion;
import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.LinkedHashMap;
import java.util.Map;

/** GET /api/health -> prueba rápida de que el servidor llega a la base de Azure. */
@WebServlet("/api/health")
public class HealthServlet extends HttpServlet {

    private final Gson gson = new Gson();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("application/json;charset=UTF-8");
        Map<String, Object> salida = new LinkedHashMap<>();
        try (Connection con = Conexion.getConnection();
             Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM Productos")) {
            rs.next();
            salida.put("ok", true);
            salida.put("productos", rs.getInt(1));
        } catch (Exception e) {
            e.printStackTrace();   // aparece en los logs de Render
            resp.setStatus(500);
            salida.put("ok", false);
            salida.put("error", "No hay conexion con la base de datos");
            salida.put("tipo", e.getClass().getSimpleName());
            salida.put("detalle", mensaje(e));
        }
        resp.getWriter().write(gson.toJson(salida));
    }

    /** Mensaje del error original (sin contraseñas), recortado. */
    private String mensaje(Throwable e) {
        Throwable t = e;
        while (t.getCause() != null && t.getCause() != t) t = t.getCause();
        String m = String.valueOf(e.getMessage());
        if (t != e && t.getMessage() != null) m = m + " | Causa: " + t.getMessage();
        m = m.replaceAll("\\s+", " ").trim();
        return m.length() > 600 ? m.substring(0, 600) : m;
    }
}
