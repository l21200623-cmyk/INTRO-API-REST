const API_URL = "https://68bb0de784055bce63f1052a.mockapi.io/api/v1/dispositivos_IoT";

// Cargar últimos registros (pulling cada 2 segundos)
async function cargarMonitoreo() {
  const res = await fetch(API_URL);
  const data = await res.json();

  // Ordenar por ID descendente y tomar los últimos 10
  const ultimos = data.sort((a, b) => b.id - a.id).slice(0, 10);

  // Renderizar tabla
  const tableBody = document.getElementById("monitorTable");
  tableBody.innerHTML = "";
  ultimos.forEach(reg => {
    tableBody.innerHTML += `
      <tr>
        <td>${reg.id}</td>
        <td>${reg.name}</td>
        <td>${reg.status}</td>
        <td>${reg.IP}</td>
        <td>${reg.date}</td>
      </tr>
    `;
  });

  // Mostrar último status
  if (ultimos.length > 0) {
    document.getElementById("lastStatus").innerHTML =
      `Último status: <strong>${ultimos[0].name} → ${ultimos[0].status}</strong>`;
  }
}

// Actualizar cada 2 segundos
setInterval(cargarMonitoreo, 2000);

// Inicializar
cargarMonitoreo();
