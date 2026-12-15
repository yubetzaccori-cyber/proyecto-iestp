const formTicket = document.getElementById("formTicket");
const listaTickets = document.getElementById("listaTickets");

let tickets = [];
let contadorId = 1;

formTicket.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById("usuario").value;
  const descripcion = document.getElementById("descripcion").value;
  const prioridad = document.getElementById("prioridad").value;

  const nuevoTicket = {
    id: "TCK-00" + contadorId,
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

function mostrarTickets() {
  listaTickets.innerHTML = "";

  for (let i = 0; i < tickets.length; i++) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${tickets[i].id}</td>
      <td>${tickets[i].usuario}</td>
      <td>${tickets[i].descripcion}</td>
      <td>${tickets[i].prioridad}</td>
      <td>${tickets[i].estado}</td>
    `;
    listaTickets.appendChild(fila);
  }
}