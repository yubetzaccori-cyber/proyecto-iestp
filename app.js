const formTicket = document.getElementById("formTicket");
const listaTickets = document.getElementById("listaTickets");

let tickets = [];
let contadorId = 1;

function mostrarTickets() {
  listaTickets.innerHTML = "";
  tickets.forEach(function (ticket) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${ticket.id}</td>
      <td>${ticket.usuario}</td>
      <td>${ticket.descripcion}</td>
      <td>${ticket.prioridad}</td>
      <td>${ticket.estado}</td>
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
  mostrarTickets();
  formTicket.reset();
});
