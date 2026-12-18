const formTicket = document.getElementById("formTicket");
const listaTickets = document.getElementById("listaTickets");

let tickets = [];
let contadorId = 1;

function escaparTexto(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function validarDatosTicket(usuario, descripcion, prioridad) {
  if (usuario.length < 3) {
    return "El nombre de usuario debe tener al menos 3 caracteres.";
  }
  if (descripcion.length < 5) {
    return "La descripción del incidente debe tener al menos 5 caracteres.";
  }
  if (prioridad === "") {
    return "Seleccione una prioridad para el ticket.";
  }
  return "";
}

function cargarDatosLocales() {
  try {
    const ticketsGuardados = localStorage.getItem("tickets_iestp");
    const contadorGuardado = localStorage.getItem("contador_iestp");

    if (ticketsGuardados) {
      tickets = JSON.parse(ticketsGuardados);
    }
    if (contadorGuardado) {
      contadorId = parseInt(contadorGuardado, 10) || 1;
    }
  } catch (error) {
    console.error("Error al recuperar datos locales:", error);
    tickets = [];
    contadorId = 1;
  }
}

function guardarDatosLocales() {
  try {
    localStorage.setItem("tickets_iestp", JSON.stringify(tickets));
    localStorage.setItem("contador_iestp", String(contadorId));
  } catch (error) {
    console.error("Error al guardar datos locales:", error);
  }
}

function cambiarEstadoTicket(idTicket) {
  tickets = tickets.map(function (ticket) {
    if (ticket.id === idTicket) {
      const nuevoEstado = ticket.estado === "Abierto" ? "Resuelto" : "Abierto";
      return {
        id: ticket.id,
        usuario: ticket.usuario,
        descripcion: ticket.descripcion,
        prioridad: ticket.prioridad,
        estado: nuevoEstado
      };
    }
    return ticket;
  });

  guardarDatosLocales();
  mostrarTickets();
}

function mostrarTickets() {
  listaTickets.innerHTML = "";
  tickets.forEach(function (ticket) {
    const fila = document.createElement("tr");
    const textoBoton = ticket.estado === "Abierto" ? "Resolver" : "Reabrir";

    fila.innerHTML = `
      <td>${escaparTexto(ticket.id)}</td>
      <td>${escaparTexto(ticket.usuario)}</td>
      <td>${escaparTexto(ticket.descripcion)}</td>
      <td>${escaparTexto(ticket.prioridad)}</td>
      <td>${escaparTexto(ticket.estado)}</td>
      <td><button type="button" onclick="cambiarEstadoTicket('${escaparTexto(ticket.id)}')">${textoBoton}</button></td>
    `;
    listaTickets.appendChild(fila);
  });
}

formTicket.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();
  const prioridad = document.getElementById("prioridad").value;

  const mensajeError = validarDatosTicket(usuario, descripcion, prioridad);
  if (mensajeError !== "") {
    alert(mensajeError);
    return;
  }

  const codigoFormateado = "TCK-" + String(contadorId).padStart(3, "0");

  const nuevoTicket = {
    id: codigoFormateado,
    usuario: usuario,
    descripcion: descripcion,
    prioridad: prioridad,
    estado: "Abierto"
  };

  tickets.push(nuevoTicket);
  contadorId++;
  guardarDatosLocales();
  mostrarTickets();
  formTicket.reset();
});

cargarDatosLocales();
mostrarTickets();
