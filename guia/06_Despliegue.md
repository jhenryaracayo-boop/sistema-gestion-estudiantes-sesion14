# Actividad 6. Despliegue (30–41)
## 6.1 Planificación
Propuesta: Render para backend Docker y frontend estático; MySQL alojado compatible, por ejemplo Aiven si ofrece un plan accesible. Requiere aprobación docente y verificar condiciones vigentes. No ingreses tarjeta ni datos de pago. Si no hay plan disponible, documenta el bloqueo y solicita alternativa.
## 6.2 Backend y base
30. Crea un Web Service desde GitHub, entorno Docker, root directory `backend`, Dockerfile `Dockerfile` relativo a esa raíz (ajusta según interfaz).
31–32. Dockerfile ejecuta `mvn clean package -DskipTests` y `java -jar app.jar`. Alternativa Maven: desde backend, `mvn clean package -DskipTests` y `java -jar target/estudiantes-semana14-0.0.1-SNAPSHOT.jar`. Se omiten pruebas de integración que requieren DB durante construcción; luego prueba API real.
33. Crea una instancia MySQL cloud, con base indicada por el proveedor. No importes datos reales. Permite conexión desde el backend según reglas del proveedor.
34. En variables de entorno del servicio define:
- DB_URL: jdbc:mysql://HOST:PUERTO/BASE (agrega parámetros TLS según proveedor; verifica certificado según sus instrucciones).
- DB_USER: usuario cloud.
- DB_PASSWORD: contraseña cloud.
- PORT: el asignado por el proveedor (si ya lo define, no lo sobrescribas).
35. FRONTEND_ORIGINS: dominio HTTPS exacto del frontend sin barra final; puedes añadir orígenes locales separados por comas si necesitas desarrollo. No uses *.
36. Despliega, revisa logs y prueba https://TU-BACKEND/api/estudiantes. JPA crea/actualiza tabla si el usuario tiene permisos. Guarda URL real.
## 6.3 Frontend
37–38. Crea Static Site conectado al repositorio, root por defecto, publish directory `frontend-estudiantes`, sin compilación (si exige comando, `echo listo`). Obtén su URL y configúrala en FRONTEND_ORIGINS del backend; redepliega backend.
39. En frontend-estudiantes/app.js reemplaza la constante API_URL por `https://TU-BACKEND/api/estudiantes` usando URL real.
40. Desde raíz: `git add frontend-estudiantes/app.js`, `git commit -m "Configura API publica"`, `git push`. Redepliega frontend.
41. Abre URL pública; revisa Console y Network. No dejes localhost en frontend publicado. Usa solo datos ficticios: esta API académica no tiene autenticación. Retira despliegue al finalizar.
