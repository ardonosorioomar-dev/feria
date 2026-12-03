package com.feria.dao.jdbc;

import com.feria.dao.ReparacionDAO;
import com.feria.model.Reparacion;
import com.feria.util.Conexion;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Guarda y lee las órdenes usando las tablas Clientes, Equipos,
 * Reparaciones e Historial_Reparacion de SistemaComputadoras.
 */
public class ReparacionDAOJdbc implements ReparacionDAO {

    private static final String SQL_LISTAR =
            "SELECT r.codigo_seguimiento, r.descripcion_problema, r.estado, "
          + "       e.tipo_equipo, e.marca, e.modelo, e.numero_serie, e.observaciones, "
          + "       c.nombre, c.apellido, c.telefono "
          + "FROM Reparaciones r "
          + "JOIN Equipos e ON e.id_equipo = r.id_equipo "
          + "JOIN Clientes c ON c.id_cliente = e.id_cliente "
          + "WHERE (? IS NULL OR r.id_usuario = ?) "
          + "ORDER BY r.id_reparacion DESC";

    @Override
    public List<Reparacion> listar(Integer idUsuario) throws SQLException {
        List<Reparacion> lista = new ArrayList<>();
        try (Connection con = Conexion.getConnection();
             PreparedStatement ps = con.prepareStatement(SQL_LISTAR)) {
            if (idUsuario == null) {
                ps.setNull(1, java.sql.Types.INTEGER);
                ps.setNull(2, java.sql.Types.INTEGER);
            } else {
                ps.setInt(1, idUsuario);
                ps.setInt(2, idUsuario);
            }
            try (ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Reparacion r = new Reparacion();
                r.setId(rs.getString("codigo_seguimiento"));
                r.setProblem(rs.getString("descripcion_problema"));
                r.setStatus(rs.getString("estado"));
                r.setType(rs.getString("tipo_equipo"));
                r.setBrand(nvl(rs.getString("marca"), "-"));
                r.setModel(nvl(rs.getString("modelo"), "-"));
                r.setSerial(nvl(rs.getString("numero_serie"), "-"));
                String apellido = nvl(rs.getString("apellido"), "");
                r.setClient((rs.getString("nombre") + " " + (apellido.equals("-") ? "" : apellido)).trim());
                r.setPhone(rs.getString("telefono"));
                leerExtras(r, rs.getString("observaciones"));
                lista.add(r);
            }
            }
        }
        return lista;
    }

    @Override
    public Reparacion registrar(Reparacion r, int idUsuario) throws SQLException {
        try (Connection con = Conexion.getConnection()) {
            con.setAutoCommit(false);
            try {
                int idCliente = buscarOCrearCliente(con, r);
                int idEquipo = crearEquipo(con, idCliente, r);
                int idReparacion = crearReparacion(con, idEquipo, idUsuario, r);

                String codigo = String.format("REP-%d-%04d", LocalDate.now().getYear(), idReparacion);
                try (PreparedStatement ps = con.prepareStatement(
                        "UPDATE Reparaciones SET codigo_seguimiento = ? WHERE id_reparacion = ?")) {
                    ps.setString(1, codigo);
                    ps.setInt(2, idReparacion);
                    ps.executeUpdate();
                }
                try (PreparedStatement ps = con.prepareStatement(
                        "INSERT INTO Historial_Reparacion (id_reparacion, id_usuario, estado, observacion) "
                      + "VALUES (?, ?, 'RECIBIDO', 'Orden registrada desde la pagina web')")) {
                    ps.setInt(1, idReparacion);
                    ps.setInt(2, idUsuario);
                    ps.executeUpdate();
                }
                con.commit();
                r.setId(codigo);
                r.setStatus("RECIBIDO");
                return r;
            } catch (SQLException ex) {
                con.rollback();
                throw ex;
            }
        }
    }

    // ---------------------------------------------------------------- helpers

    private int buscarOCrearCliente(Connection con, Reparacion r) throws SQLException {
        String[] partes = r.getClient().trim().split("\\s+", 2);
        String nombre = cortar(partes[0], 100);
        String apellido = cortar(partes.length > 1 ? partes[1] : "-", 100);
        String telefono = cortar(nvl(r.getPhone(), ""), 20);

        try (PreparedStatement ps = con.prepareStatement(
                "SELECT TOP 1 id_cliente FROM Clientes "
              + "WHERE nombre = ? AND apellido = ? AND ISNULL(telefono, '') = ?")) {
            ps.setString(1, nombre);
            ps.setString(2, apellido);
            ps.setString(3, telefono);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) return rs.getInt(1);
            }
        }
        try (PreparedStatement ps = con.prepareStatement(
                "INSERT INTO Clientes (nombre, apellido, dni, telefono) VALUES (?, ?, ?, ?)",
                Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, nombre);
            ps.setString(2, apellido);
            // La columna dni es UNIQUE y SQL Server solo permite un NULL, así que se usa un código propio.
            ps.setString(3, "WEB" + System.currentTimeMillis());
            ps.setString(4, telefono.isEmpty() ? null : telefono);
            ps.executeUpdate();
            return claveGenerada(ps);
        }
    }

    private int crearEquipo(Connection con, int idCliente, Reparacion r) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement(
                "INSERT INTO Equipos (id_cliente, tipo_equipo, marca, modelo, numero_serie, observaciones) "
              + "VALUES (?, ?, ?, ?, ?, ?)", Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, idCliente);
            ps.setString(2, cortar(nvl(r.getType(), "Otro"), 50));
            ps.setString(3, cortar(r.getBrand(), 100));
            ps.setString(4, cortar(r.getModel(), 100));
            ps.setString(5, cortar(r.getSerial(), 100));
            ps.setString(6, cortar(armarExtras(r), 500));
            ps.executeUpdate();
            return claveGenerada(ps);
        }
    }

    private int crearReparacion(Connection con, int idEquipo, int idUsuario, Reparacion r) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement(
                "INSERT INTO Reparaciones (codigo_seguimiento, id_equipo, id_usuario, descripcion_problema, estado) "
              + "VALUES (?, ?, ?, ?, 'RECIBIDO')", Statement.RETURN_GENERATED_KEYS)) {
            ps.setString(1, "TMP-" + System.nanoTime());   // se reemplaza por REP-AAAA-0000
            ps.setInt(2, idEquipo);
            ps.setInt(3, idUsuario);
            ps.setString(4, cortar(r.getProblem(), 500));
            ps.executeUpdate();
            return claveGenerada(ps);
        }
    }

    private int claveGenerada(PreparedStatement ps) throws SQLException {
        try (ResultSet rs = ps.getGeneratedKeys()) {
            if (rs.next()) return rs.getInt(1);
        }
        throw new SQLException("No se obtuvo el id generado");
    }

    /** Datos del formulario que no tienen columna propia se guardan en Equipos.observaciones. */
    private String armarExtras(Reparacion r) {
        String piezas = (r.getParts() == null || r.getParts().isEmpty())
                ? "Revisión General" : String.join(", ", r.getParts());
        return "Modo: " + nvl(r.getMode(), "-")
             + " | Piezas: " + piezas
             + " | Origen: " + nvl(r.getOrigin(), "-")
             + " | Urgencia: " + nvl(r.getUrgency(), "-")
             + " | Cargador: " + nvl(r.getCharger(), "-");
    }

    private void leerExtras(Reparacion r, String texto) {
        r.setMode("Revisión general");
        r.setParts(new ArrayList<>(List.of("Revisión General")));
        r.setOrigin("-");
        r.setUrgency("Estándar");
        if (texto == null) return;
        for (String parte : texto.split(" \\| ")) {
            if (parte.startsWith("Modo: ")) r.setMode(parte.substring(6));
            else if (parte.startsWith("Piezas: ")) r.setParts(new ArrayList<>(Arrays.asList(parte.substring(8).split(", "))));
            else if (parte.startsWith("Origen: ")) r.setOrigin(parte.substring(8));
            else if (parte.startsWith("Urgencia: ")) r.setUrgency(parte.substring(10));
            else if (parte.startsWith("Cargador: ")) r.setCharger(parte.substring(10));
        }
    }

    private static String nvl(String s, String porDefecto) {
        return (s == null || s.isBlank()) ? porDefecto : s;
    }

    private static String cortar(String s, int max) {
        if (s == null) return null;
        s = s.trim();
        return s.length() <= max ? s : s.substring(0, max);
    }
}
