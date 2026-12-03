package com.feria.model;

/** Usuario de la tabla Usuarios (con el nombre de su rol). */
public class Usuario {
    private int id;
    private String usuario;
    private String contrasena;   // nunca se envía al navegador
    private String nombre;
    private String apellido;
    private String correo;
    private String estado;
    private String rol;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getUsuario() { return usuario; }
    public void setUsuario(String usuario) { this.usuario = usuario; }
    public String getContrasena() { return contrasena; }
    public void setContrasena(String contrasena) { this.contrasena = contrasena; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getApellido() { return apellido; }
    public void setApellido(String apellido) { this.apellido = apellido; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public String getRol() { return rol; }
    public void setRol(String rol) { this.rol = rol; }

    /** El personal del taller ve todas las órdenes; el cliente solo las suyas. */
    public boolean esPersonal() {
        return "ADMINISTRADOR".equals(rol) || "VENDEDOR".equals(rol) || "TECNICO".equals(rol);
    }
}
