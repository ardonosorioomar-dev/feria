package com.feria.dao;

import com.feria.model.Usuario;
import java.sql.SQLException;

public interface UsuarioDAO {
    /** Busca por correo o por nombre de usuario. Devuelve null si no existe. */
    Usuario buscarPorLogin(String login) throws SQLException;

    boolean existeCorreo(String correo) throws SQLException;

    /** Crea un usuario con rol CLIENTE y contraseña ya cifrada. */
    Usuario registrar(String nombreCompleto, String correo, String contrasenaCifrada) throws SQLException;

    void actualizarContrasena(int idUsuario, String contrasenaCifrada) throws SQLException;
}
