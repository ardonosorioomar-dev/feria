package com.feria.dao.jdbc;

import com.feria.dao.UsuarioDAO;
import com.feria.model.Usuario;
import com.feria.util.Conexion;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class UsuarioDAOJdbc implements UsuarioDAO {

    private static final String SQL_BUSCAR =
            "SELECT TOP 1 u.id_usuario, u.nombre_usuario, u.contrasena, u.nombre, u.apellido, "
          + "       u.correo, u.estado, r.nombre_rol "
          + "FROM Usuarios u JOIN Roles r ON r.id_rol = u.id_rol "
          + "WHERE LOWER(u.correo) = LOWER(?) OR LOWER(u.nombre_usuario) = LOWER(?)";

    @Override
    public Usuario buscarPorLogin(String login) throws SQLException {
        try (Connection con = Conexion.getConnection();
             PreparedStatement ps = con.prepareStatement(SQL_BUSCAR)) {
            ps.setString(1, login);
            ps.setString(2, login);
            try (ResultSet rs = ps.executeQuery()) {
                if (!rs.next()) return null;
                Usuario u = new Usuario();
                u.setId(rs.getInt("id_usuario"));
                u.setUsuario(rs.getString("nombre_usuario"));
                u.setContrasena(rs.getString("contrasena"));
                u.setNombre(rs.getString("nombre"));
                u.setApellido(rs.getString("apellido"));
                u.setCorreo(rs.getString("correo"));
                u.setEstado(rs.getString("estado"));
                u.setRol(rs.getString("nombre_rol"));
                return u;
            }
        }
    }

    @Override
    public boolean existeCorreo(String correo) throws SQLException {
        try (Connection con = Conexion.getConnection()) {
            return existe(con, "SELECT 1 FROM Usuarios WHERE LOWER(correo) = LOWER(?)", correo);
        }
    }

    @Override
    public Usuario registrar(String nombreCompleto, String correo, String contrasenaCifrada) throws SQLException {
        try (Connection con = Conexion.getConnection()) {
            con.setAutoCommit(false);
            try {
                int idRol = rolCliente(con);
                String nombreUsuario = nombreUsuarioLibre(con, correo);

                String[] partes = nombreCompleto.trim().split("\\s+", 2);
                String nombre = cortar(partes[0], 100);
                String apellido = cortar(partes.length > 1 ? partes[1] : "-", 100);

                int id;
                try (PreparedStatement ps = con.prepareStatement(
                        "INSERT INTO Usuarios (id_rol, nombre_usuario, contrasena, nombre, apellido, correo, estado) "
                      + "VALUES (?, ?, ?, ?, ?, ?, 'ACTIVO')", Statement.RETURN_GENERATED_KEYS)) {
                    ps.setInt(1, idRol);
                    ps.setString(2, nombreUsuario);
                    ps.setString(3, contrasenaCifrada);
                    ps.setString(4, nombre);
                    ps.setString(5, apellido);
                    ps.setString(6, cortar(correo, 100));
                    ps.executeUpdate();
                    try (ResultSet rs = ps.getGeneratedKeys()) {
                        rs.next();
                        id = rs.getInt(1);
                    }
                }
                con.commit();

                Usuario u = new Usuario();
                u.setId(id);
                u.setUsuario(nombreUsuario);
                u.setNombre(nombre);
                u.setApellido(apellido);
                u.setCorreo(correo);
                u.setEstado("ACTIVO");
                u.setRol("CLIENTE");
                return u;
            } catch (SQLException ex) {
                con.rollback();
                throw ex;
            }
        }
    }

    @Override
    public void actualizarContrasena(int idUsuario, String contrasenaCifrada) throws SQLException {
        try (Connection con = Conexion.getConnection();
             PreparedStatement ps = con.prepareStatement("UPDATE Usuarios SET contrasena = ? WHERE id_usuario = ?")) {
            ps.setString(1, contrasenaCifrada);
            ps.setInt(2, idUsuario);
            ps.executeUpdate();
        }
    }

    // ---------------------------------------------------------------- helpers

    /** La tabla Roles del script no trae CLIENTE: se crea la primera vez que alguien se registra. */
    private int rolCliente(Connection con) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("SELECT id_rol FROM Roles WHERE nombre_rol = 'CLIENTE'");
             ResultSet rs = ps.executeQuery()) {
            if (rs.next()) return rs.getInt(1);
        }
        try (PreparedStatement ps = con.prepareStatement(
                "INSERT INTO Roles (nombre_rol, descripcion) VALUES ('CLIENTE', 'Cliente registrado desde la pagina web')",
                Statement.RETURN_GENERATED_KEYS)) {
            ps.executeUpdate();
            try (ResultSet rs = ps.getGeneratedKeys()) {
                rs.next();
                return rs.getInt(1);
            }
        }
    }

    /** Usa la parte del correo antes de la @ y agrega un número si ya existe. */
    private String nombreUsuarioLibre(Connection con, String correo) throws SQLException {
        String base = correo.split("@")[0].toLowerCase().replaceAll("[^a-z0-9._-]", "");
        if (base.isEmpty()) base = "cliente";
        base = cortar(base, 40);
        String candidato = base;
        int n = 1;
        while (existe(con, "SELECT 1 FROM Usuarios WHERE LOWER(nombre_usuario) = LOWER(?)", candidato)) {
            candidato = base + (++n);
        }
        return candidato;
    }

    private boolean existe(Connection con, String sql, String valor) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, valor);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next();
            }
        }
    }

    private static String cortar(String s, int max) {
        s = s.trim();
        return s.length() <= max ? s : s.substring(0, max);
    }
}
