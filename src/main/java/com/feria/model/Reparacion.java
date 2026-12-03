package com.feria.model;

/** Orden de reparación tal como la usa la página (reparaciones.js). */
public class Reparacion {

    private String id;
    private String type;
    private String brand;
    private String model;
    private String serial;
    private String client;
    private String phone;
    private String mode;
    private java.util.List<String> parts;
    private String origin;
    private String problem;
    private String urgency;
    private String charger;
    private String status;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public String getSerial() { return serial; }
    public void setSerial(String serial) { this.serial = serial; }
    public String getClient() { return client; }
    public void setClient(String client) { this.client = client; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }
    public java.util.List<String> getParts() { return parts; }
    public void setParts(java.util.List<String> parts) { this.parts = parts; }
    public String getOrigin() { return origin; }
    public void setOrigin(String origin) { this.origin = origin; }
    public String getProblem() { return problem; }
    public void setProblem(String problem) { this.problem = problem; }
    public String getUrgency() { return urgency; }
    public void setUrgency(String urgency) { this.urgency = urgency; }
    public String getCharger() { return charger; }
    public void setCharger(String charger) { this.charger = charger; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
