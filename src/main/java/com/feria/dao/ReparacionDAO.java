package com.feria.dao;

import com.feria.model.Reparacion;
import java.sql.SQLException;
import java.util.List;

public interface ReparacionDAO {
    /** idUsuario = null devuelve todas las órdenes; con un id, solo las de ese usuario. */
    List<Reparacion> listar(Integer idUsuario) throws SQLException;
    Reparacion registrar(Reparacion r, int idUsuario) throws SQLException;
}
