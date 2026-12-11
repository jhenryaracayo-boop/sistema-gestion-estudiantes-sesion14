# Sistema de Gestión de Estudiantes

## Descripción
CRUD de estudiantes con DNI, correo y carrera. Continuación de Semana 13 para Git y despliegue.

## Tecnologías
HTML5, CSS3, Bootstrap, JavaScript, Spring Boot 4.0.0, Spring Data JPA, MySQL, Maven.

## Estructura
- frontend-estudiantes/: interfaz web.
- backend/: API REST Java.
- guia/: actividades en orden y reflexión.

## Requisitos
Java 17 o superior compatible (puedes usar tu Java 25), Maven o Maven Wrapper, MySQL, Git, VS Code y Live Server.

## Ejecución local
Ejecuta base_datos.sql en Workbench. En PowerShell, dentro de backend, configura DB_PASSWORD (y DB_USER si no es root), luego ejecuta `./mvnw.cmd spring-boot:run`. Abre frontend-estudiantes/index.html con Live Server en puerto 5500. API: http://localhost:8082/api/estudiantes.

## Endpoints
GET y POST /api/estudiantes; GET, PUT y DELETE /api/estudiantes/{id}.

## Autor
jhenry wiliam

## Seguridad
No publicar secretos ni datos reales. La API de práctica no tiene autenticación: usar exclusivamente datos ficticios y retirar el servicio público al terminar.

## Despliegue
- Backend (Render): https://sistema-gestion-estudiantes-sesion14.onrender.com/api/estudiantes
- Frontend (Render): PEGA_AQUI_LA_URL
- Base de datos: TiDB Cloud