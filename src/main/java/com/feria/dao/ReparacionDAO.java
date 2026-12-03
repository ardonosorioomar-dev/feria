package com.feria.dao;

import com.feria.model.Reparacion;
import java.sql.SQLException;
import java.util.List;

public interface ReparacionDAO {
    List<Reparacion> listar() throws SQLException;
    Reparacion registrar(Reparacion r) throws SQLException;
}
