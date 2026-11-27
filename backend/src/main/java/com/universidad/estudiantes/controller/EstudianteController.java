package com.universidad.estudiantes.controller;
import com.universidad.estudiantes.entity.Estudiante;
import com.universidad.estudiantes.repository.EstudianteRepository;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
// Recibe solicitudes HTTP y devuelve datos JSON.
@RestController
@RequestMapping("/api/estudiantes")
public class EstudianteController {
    private final EstudianteRepository repository;
    public EstudianteController(EstudianteRepository repository) { this.repository = repository; }
    // GET: consultar todos los estudiantes.
    @GetMapping
    public List<Estudiante> listar() { return repository.findAll(); }
    // GET por ID: devuelve 404 si no existe.
    @GetMapping("/{id}")
    public ResponseEntity<Estudiante> buscar(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }
    private boolean dniValido(Estudiante e) { return e.getDni() != null && e.getDni().matches("[0-9]{8}"); }
    // Validación también en servidor: Postman puede saltar la validación web.
    private boolean datosValidos(Estudiante e) {
        return dniValido(e) && texto(e.getNombres(), 255) && texto(e.getApellidos(), 255)
            && texto(e.getCarrera(), 100) && texto(e.getCorreo(), 255)
            && e.getCorreo().matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+");
    }
    private boolean texto(String valor, int max) {
        return valor != null && !valor.isBlank() && valor.length() <= max;
    }
    // POST: crea un estudiante con ID automático.
    @PostMapping
    public ResponseEntity<Estudiante> registrar(@RequestBody Estudiante estudiante) {
        if (!datosValidos(estudiante)) return ResponseEntity.badRequest().build();
        estudiante.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(estudiante));
    }
    // PUT: modifica un estudiante existente.
    @PutMapping("/{id}")
    public ResponseEntity<Estudiante> actualizar(@PathVariable Long id, @RequestBody Estudiante datos) {
        if (!datosValidos(datos)) return ResponseEntity.badRequest().build();
        return repository.findById(id).map(estudiante -> {
            estudiante.setNombres(datos.getNombres());
            estudiante.setApellidos(datos.getApellidos());
            estudiante.setDni(datos.getDni());
            estudiante.setCorreo(datos.getCorreo());
            estudiante.setCarrera(datos.getCarrera());
            return ResponseEntity.ok(repository.save(estudiante));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }
    // DELETE: elimina el registro indicado.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
