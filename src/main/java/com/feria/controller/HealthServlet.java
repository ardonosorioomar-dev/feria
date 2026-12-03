package com.feria.controller;

import com.feria.util.Conexion;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

/** GET /api/health -> prueba rápida de que el servidor llega a la base de Azure. */
@WebServlet("/api/health")
public class HealthServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.setContentType("application/json;charset=UTF-8");
        try (Connection con = Conexion.getConnection();
             Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM Productos")) {
            rs.next();
            resp.getWriter().write("{\"ok\":true,\"productos\":" + rs.getInt(1) + "}");
        } catch (Exception e) {
            getServletContext().log("Fallo la prueba de conexion", e);
            resp.setStatus(500);
            resp.getWriter().write("{\"ok\":false,\"error\":\"No hay conexion con la base de datos\"}");
        }
    }
}
