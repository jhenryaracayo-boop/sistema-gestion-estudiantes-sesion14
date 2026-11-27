# Explicación sencilla para exposición
- pom.xml: Maven administra librerías y compilación.
- Application: inicia Spring Boot.
- Entity: representa la tabla; @Id identifica y @GeneratedValue genera ID automático; getters leen y setters modifican.
- Repository: JPA permite guardar, consultar y eliminar sin SQL manual.
- Controller: recibe GET, POST, PUT y DELETE; valida y guarda datos.
- CorsConfig: permite solicitudes desde el frontend autorizado.
- application.properties: puerto y conexión por variables de entorno.
- index.html: formulario y tabla; style.css: apariencia; app.js: captura, valida y envía JSON mediante fetch.
- Dockerfile: compila y ejecuta backend en cloud.
- .gitignore: excluye archivos innecesarios y secretos; README explica el proyecto.
Flujo: usuario → JavaScript → API REST → Repository → MySQL → respuesta JSON → tabla.
