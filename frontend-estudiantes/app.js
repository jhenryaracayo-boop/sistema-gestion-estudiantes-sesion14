// Dirección local de la API. En actividad 6 reemplazar por URL HTTPS pública.
const API_URL = "https://sistema-gestion-estudiantes-sesion14.onrender.com/api/estudiantes";
 const tabla = document.getElementById('tablaEstudiantes');
 const form = document.getElementById('formEstudiante');
 const mensaje = document.getElementById('mensaje');
 const btnRegistrar = document.getElementById('btnRegistrar');
 const btnActualizar = document.getElementById('btnActualizar');
 const btnCancelar = document.getElementById('btnCancelar');

// GET: obtiene los datos del servidor.
async function listarEstudiantes() {
   try {
     const respuesta = await fetch(API_URL);
     if (!respuesta.ok) {
       throw new Error(`Error HTTP ${respuesta.status}`);
     }
     const estudiantes = await respuesta.json();
     mostrarEstudiantes(estudiantes);
   } catch (error) {
     console.error(error);
     mostrarMensaje('No se pudo cargar la lista de estudiantes.', 'danger');
   }
 }

// Construye la tabla y los botones sin insertar HTML de usuarios.
function mostrarEstudiantes(estudiantes) {
   tabla.replaceChildren();
   document.getElementById('total').textContent = estudiantes.length;

    if (estudiantes.length === 0) {
      const fila = tabla.insertRow();
      const celda = fila.insertCell();
      celda.colSpan = 7;
      celda.className = 'text-center text-muted';
      celda.textContent = 'No hay estudiantes registrados.';
      return;
    }

    estudiantes.forEach(e => {
      const fila = tabla.insertRow();
      [e.id, e.nombres, e.apellidos, e.dni ?? "Pendiente", e.correo, e.carrera || "Sin asignar"].forEach(valor => {
        fila.insertCell().textContent = valor;
      });

       const acciones = fila.insertCell();
       const btnEditar = document.createElement('button');
       btnEditar.className = 'btn btn-sm btn-warning me-2';
       btnEditar.textContent = 'Editar';
       btnEditar.addEventListener('click', () => cargarParaEditar(e));

       const btnEliminar = document.createElement('button');
       btnEliminar.className = 'btn btn-sm btn-danger';
       btnEliminar.textContent = 'Eliminar';
       btnEliminar.addEventListener('click', () => eliminarEstudiante(e.id));

      acciones.append(btnEditar, btnEliminar);
    });

}

// Muestra avisos de éxito o error.
function mostrarMensaje(texto, tipo) {
  const alerta = document.createElement('div');
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = texto;
  mensaje.replaceChildren(alerta);
  setTimeout(() => alerta.remove(), 4000);
}

// Lee los campos y elimina espacios sobrantes.
function obtenerDatosFormulario() {
  return {
     nombres: document.getElementById('nombres').value.trim(),
     apellidos: document.getElementById('apellidos').value.trim(),
     dni: document.getElementById('dni').value.trim(),
     correo: document.getElementById('correo').value.trim(),
     carrera: document.getElementById('carrera').value.trim()
  };
}

// Comprueba los datos antes de enviarlos.
function validar(estudiante) {
  if (!estudiante.nombres || !estudiante.apellidos ||
      !estudiante.dni || !estudiante.correo || !estudiante.carrera) {
    return 'Todos los campos son obligatorios.';
  }
  if (!/^[0-9]{8}$/.test(estudiante.dni)) {
    return 'El DNI debe tener 8 dígitos numéricos.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(estudiante.correo)) {
    return 'Ingresa un correo electrónico válido.';
  }
  if (estudiante.carrera.length > 100) return "Carrera demasiado larga.";
  return null;
}

// POST: envía los datos en JSON.
async function registrarEstudiante(evento) {
  evento.preventDefault();

    const estudiante = obtenerDatosFormulario();
    const error = validar(estudiante);
    if (error) {
      mostrarMensaje(error, 'warning');
      return;
    }

  try {
    const respuesta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(estudiante)
    });
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }
    mostrarMensaje('Estudiante registrado correctamente.', 'success');
    form.reset();
    listarEstudiantes();
  } catch (error) {
    console.error(error);
    mostrarMensaje('No se pudo registrar. Revisa los datos (¿DNI o correo repetidos?).',
'danger');

    }
}

form.addEventListener('submit', evento => {
  if (document.getElementById('idEstudiante').value) { evento.preventDefault(); actualizarEstudiante(); }
  else registrarEstudiante(evento);
});

// Carga el registro seleccionado en el formulario.
function cargarParaEditar(e) {
  document.getElementById("carrera").value = e.carrera ?? "";
  document.getElementById('idEstudiante').value = e.id;
  document.getElementById('nombres').value = e.nombres;
  document.getElementById('apellidos').value = e.apellidos;
  document.getElementById('dni').value = e.dni ?? ''; 
  document.getElementById('correo').value = e.correo;
  btnRegistrar.classList.add('d-none');
  btnActualizar.classList.remove('d-none');
  btnCancelar.classList.remove('d-none');
}

// Limpia el formulario y restaura los botones.
function cancelarEdicion() {
  form.reset();
  document.getElementById('idEstudiante').value = '';
  btnRegistrar.classList.remove('d-none');
  btnActualizar.classList.add('d-none');
  btnCancelar.classList.add('d-none');
}

// PUT: envía los cambios usando el ID.
async function actualizarEstudiante() {
  const id = document.getElementById('idEstudiante').value;
  const estudiante = obtenerDatosFormulario();
  const error = validar(estudiante);
  if (error) {
    mostrarMensaje(error, 'warning');
    return;
  }

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(estudiante)
      });
      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }
      mostrarMensaje('Estudiante actualizado correctamente.', 'success');
      cancelarEdicion();
      listarEstudiantes();
    } catch (error) {
      console.error(error);
      mostrarMensaje('No se pudo actualizar al estudiante.', 'danger');
    }
}

// DELETE: pide confirmación antes de eliminar.
async function eliminarEstudiante(id) {
  if (!confirm('¿Deseas eliminar a este estudiante?')) {
    return;
  }
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);

       }
       if (document.getElementById('idEstudiante').value === String(id)) cancelarEdicion();
       mostrarMensaje('Estudiante eliminado.', 'success');
       listarEstudiantes();
     } catch (error) {
       console.error(error);
       mostrarMensaje('No se pudo eliminar al estudiante.', 'danger');
     }
 }

 btnActualizar.addEventListener('click', actualizarEstudiante);
 btnCancelar.addEventListener('click', cancelarEdicion);

 document.addEventListener('DOMContentLoaded', listarEstudiantes);
 