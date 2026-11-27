# Actividad 7. Verificación y solución de errores
| Prueba | Resultado esperado | Estado real |
|---|---|---|
| URL frontend | Página y estilos visibles | Pendiente |
| Carga estudiantes | GET 200 y JSON | Pendiente |
| Registrar | POST 201 y mensaje | Pendiente |
| Persistencia | Recarga y DB cloud conservan registro | Pendiente |
| CORS | Sin bloqueo en Console | Pendiente |
| Logs backend | Sin errores críticos | Pendiente |
| Commit remoto | Cambios trazables | Pendiente |
Prueba adicional: PUT por ID y DELETE de registro ficticio en Postman.
Diagnóstico: 404 → revisar raíz e index; Failed to fetch → URL y servicio; CORS → origen exacto; 500 → logs y variables; DB refused → host, puerto y acceso; sin registros → GET y DB; cambios invisibles → commit, deploy y Ctrl+F5.
