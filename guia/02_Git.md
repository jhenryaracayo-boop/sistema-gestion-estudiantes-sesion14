# Actividad 2. Instalación y configuración de Git (7–10)
7. Descarga Git para Windows desde https://git-scm.com/downloads e instala.
8. Abre una terminal nueva: `git --version`.
9. Configura tu identidad (reemplaza los ejemplos; puedes usar correo noreply de GitHub):
```powershell
git config --global user.name "Nombre Apellido"
git config --global user.email "correo@ejemplo.com"
```
10. Verifica `git config --global --list` (oculta datos privados al capturar).
Explicación: Git registra versiones; user.name y user.email identifican al autor.
