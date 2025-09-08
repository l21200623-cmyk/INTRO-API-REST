const API_URL = "https://68bb0de784055bce63f1052a.mockapi.io/api/v1/dispositivos_IoT";

// Obtener IP pública del cliente
async function getPublicIP() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    return data.ip;
  } catch {
    return "IP no disponible";
  }
}

// Manejar envío de formulario
document.getElementById("statusForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("deviceName").value;   // nuevo campo (nombre del dispositivo)
  const status = document.getElementById("statusSelect").value;
  const ip = await getPublicIP();

  const nuevoRegistro = {
    name: name,  // el usuario define el nombre
    status: status,
    IP: ip,
    date: new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" })
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoRegistro)
  });

  // limpiar formulario
  document.getElementById("statusForm").reset();

  cargarRegistros();
});

// Cargar últimos registros
async function cargarRegistros() {
  const res = await fetch(API_URL);
  const data = await res.json();

  // Ordenar por ID descendente y tomar los últimos 5
  const ultimos = data.sort((a, b) => b.id - a.id).slice(0, 5);

  // Renderizar tabla
  const tableBody = document.getElementById("registrosTable");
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

// Inicializar
cargarRegistros();
