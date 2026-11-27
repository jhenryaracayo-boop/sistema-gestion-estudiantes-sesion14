# Actividad 1. Preparación del proyecto web (pasos 1–6)
Objetivo: comprobar Semana 13 antes de versionar.
1. Abre la raíz del ZIP descomprimido en VS Code. Identifica frontend-estudiantes y backend.
2. Revisa index.html, style.css, app.js; backend/src/main/java/com/universidad/estudiantes contiene entity, repository, controller y config. application.properties está en resources.
3. Inicia MySQL. En Workbench (alternativa a phpMyAdmin que ya utilizaste), ejecuta base_datos.sql. No borres tu tabla existente. Verifica `DESCRIBE estudiantes;` y `SELECT * FROM estudiantes;` después de iniciar el backend.
4. Detén la aplicación anterior si ocupa 8082. En PowerShell desde la raíz:
```powershell
cd backend
$env:DB_USER = 'root'
$env:DB_PASSWORD = Read-Host 'Contraseña MySQL local'
.\mvnw.cmd spring-boot:run
```
Abre http://localhost:8082/api/estudiantes. La guía usa 8080 como ejemplo; conservamos 8082.
5. En VS Code instala Live Server si falta. Clic derecho en frontend-estudiantes/index.html > Open with Live Server. Usa puerto 5500. Registra un estudiante ficticio, edita y verifica en MySQL. Si usas otro puerto, ajusta FRONTEND_ORIGINS antes de arrancar Java.
6. Revisa .gitignore antes de agregar archivos; no subas contraseñas ni datos reales. Se incluye desde el inicio por seguridad; se revisará en actividad 5.

| Punto de verificación | Sí/No | Observaciones |
|---|---|---|
| Frontend abre | Pendiente | |
| API responde | Pendiente | |
| MySQL y base existen | Pendiente | |
| Registro de prueba | Pendiente | |
| Estructura identificada | Pendiente | |
