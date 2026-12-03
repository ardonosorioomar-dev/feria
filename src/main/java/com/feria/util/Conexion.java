package com.feria.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * Conexión a Azure SQL Database por JDBC.
 * Los datos se leen de variables de entorno (en Render: pestaña Environment),
 * así la contraseña nunca queda escrita en el código.
 */
public class Conexion {

    private static String env(String clave, String porDefecto) {
        String v = System.getenv(clave);
        return (v == null || v.isBlank()) ? porDefecto : v;
    }

    public static Connection getConnection() throws SQLException {
        String host = env("DB_HOST", "feria-server.database.windows.net");
        String base = env("DB_NAME", "SistemaComputadoras");
        String usuario = env("DB_USER", "adminferia");
        String clave = env("DB_PASS", "");

        String url = "jdbc:sqlserver://" + host + ":1433;databaseName=" + base
                + ";encrypt=true;trustServerCertificate=false"
                + ";hostNameInCertificate=*.database.windows.net;loginTimeout=30;";
        try {
            Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver");
        } catch (ClassNotFoundException e) {
            throw new SQLException("No se encontró el driver de SQL Server", e);
        }
        return DriverManager.getConnection(url, usuario, clave);
    }
}
