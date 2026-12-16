const formTicket = document.getElementById("formTicket");
const listaTickets = document.getElementById("listaTickets");

let tickets = [];
let contadorId = 1;

function escaparTexto(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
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

function mostrarTickets() {
  listaTickets.innerHTML = "";
  tickets.forEach(function (ticket) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${escaparTexto(ticket.id)}</td>
      <td>${escaparTexto(ticket.usuario)}</td>
      <td>${escaparTexto(ticket.descripcion)}</td>
      <td>${escaparTexto(ticket.prioridad)}</td>
      <td>${escaparTexto(ticket.estado)}</td>
    `;
    listaTickets.appendChild(fila);
  });
}

formTicket.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();
  const prioridad = document.getElementById("prioridad").value;

  if (usuario === "" || descripcion === "") {
    alert("Por favor, complete el usuario y la descripción del incidente.");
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
