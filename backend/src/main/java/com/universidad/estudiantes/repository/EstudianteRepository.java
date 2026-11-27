package com.universidad.estudiantes.repository;
import com.universidad.estudiantes.entity.Estudiante;
import org.springframework.data.jpa.repository.JpaRepository;
// JPA proporciona las operaciones CRUD sin escribir SQL manual.
public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {}
