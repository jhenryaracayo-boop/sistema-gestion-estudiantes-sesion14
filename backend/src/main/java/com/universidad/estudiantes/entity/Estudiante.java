package com.universidad.estudiantes.entity;
import jakarta.persistence.*;
// Relaciona la clase Java con la tabla de MySQL.
@Entity
@Table(name = "estudiantes")
public class Estudiante {
    // Identificador único, generado por MySQL.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    // Datos personales y académicos.
    @Column(nullable = false)
    private String nombres;
    @Column(nullable = false)
    private String apellidos;
    @Column(unique = true, length = 8)
    private String dni;
    @Column(nullable = false, unique = true)
    private String correo;
    @Column(length = 100)
    private String carrera;
    // Getters leen los datos; setters los modifican.
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNombres() { return nombres; }
    public void setNombres(String nombres) { this.nombres = nombres; }
    public String getApellidos() { return apellidos; }
    public void setApellidos(String apellidos) { this.apellidos = apellidos; }
    public String getDni() { return dni; }
    public void setDni(String dni) { this.dni = dni; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getCarrera() { return carrera; }
    public void setCarrera(String carrera) { this.carrera = carrera; }
}
