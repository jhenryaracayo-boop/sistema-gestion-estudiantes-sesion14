-- Crea la base local si no existe. No borra datos ni incluye registros reales.
CREATE DATABASE IF NOT EXISTS bd_estudiantes CHARACTER SET utf8mb4;
USE bd_estudiantes;
-- Spring Data JPA crea o actualiza la tabla estudiantes al iniciar.
