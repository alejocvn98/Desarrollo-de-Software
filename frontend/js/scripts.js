const API_URL = "http://localhost:3000/api/eventos";
let eventoEditando = null;

// Mostrar/ocultar el formulario
function mostrarFormulario() {
  const formulario = document.getElementById("formularioEvento");

  if (formulario.classList.contains("d-none")) {
    eventoEditando = null;  
    document.getElementById("formNuevoEvento").reset(); 
  }

  formulario.classList.toggle("d-none");
}

// Añadir o editar evento
async function añadirEvento() {
  const nombre = document.getElementById("nombre").value;
  const lugar = document.getElementById("lugar").value;
  const fecha = document.getElementById("fecha").value;
  const enlace = document.getElementById("enlace").value;

  const datos = { nombre, lugar, fecha, enlace };

  try {
    let response;

    if (eventoEditando) {
      // EDITAR
      response = await fetch(`${API_URL}/${eventoEditando}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      eventoEditando = null;
    } else {
      // CREAR
      response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
    }

    if (response.ok) {
      alert("Cambios guardados.");
      recuperarEventos();
      document.getElementById("formNuevoEvento").reset();
      mostrarFormulario();
    } else {
      alert("Error al guardar.");
    }

  } catch (error) {
    console.error("Error al guardar:", error);
  }
}

// Recuperar eventos y mostrarlos
async function recuperarEventos(filtro = "") {
  try {
    const url = filtro
      ? `${API_URL}?filtro=${encodeURIComponent(filtro)}`
      : API_URL;

    const response = await fetch(url);
    if (!response.ok) return;

    const eventos = await response.json();

    const tabla = document.getElementById("tabla-eventos");
    const tablaBody = document.getElementById("events");
    const noResult = document.getElementById("no-result");

    tablaBody.innerHTML = "";

    if (eventos.length === 0) {
      tabla.style.display = "none";
      noResult.style.display = "block";
      return;
    }

    tabla.style.display = "table";
    noResult.style.display = "none";

    eventos.forEach((evento) => {
      const fechaFormateada = new Date(evento.fecha).toLocaleDateString("es-ES", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });

      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${evento.nombre}</td>
        <td>${evento.lugar}</td>
        <td>${fechaFormateada}</td>
        <td><a href="${evento.enlace || "#"}" target="_blank">${evento.enlace || ""}</a></td>
        <td>
          <button class="btn btn-outline-primary btn-sm" onclick="editarEvento(${evento.id})">✏️</button>
          <button class="btn btn-outline-danger btn-sm" onclick="eliminarEvento(${evento.id})">🗑️</button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });

  } catch (error) {
    console.error("Error al recuperar los eventos:", error);
  }
}

// Limpiar filtro
function limpiarFiltro() {
  const input = document.getElementById("filtro");
  input.value = "";
  input.focus();
  recuperarEventos();
}

// Cargar eventos al inicio
document.addEventListener("DOMContentLoaded", () => {
  recuperarEventos();
});

// Eliminar
async function eliminarEvento(id) {
  if (!confirm("¿Seguro que deseas eliminar este evento?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (response.ok) {
      alert("Evento eliminado.");
      recuperarEventos();
    } else {
      alert("Error al eliminar el evento.");
    }
  } catch (error) {
    console.error(error);
    alert("Error al eliminar el evento.");
  }
}

// Editar
async function editarEvento(id) {
  eventoEditando = id;

  const formulario = document.getElementById("formularioEvento");
  if (formulario.classList.contains("d-none")) {
    formulario.classList.remove("d-none");
  }

  const response = await fetch(API_URL);
  const eventos = await response.json();
  const evento = eventos.find(e => e.id === id);

  if (!evento) return alert("No se encontró el evento.");

  document.getElementById("nombre").value = evento.nombre;
  document.getElementById("lugar").value = evento.lugar;
  document.getElementById("fecha").value = evento.fecha.split("T")[0];
  document.getElementById("enlace").value = evento.enlace;
}
