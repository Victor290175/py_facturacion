// Control de los eventos de cada botón de la ventana principal
function action(type) {
  switch (type) {
    case 'clientes':
      window.location.href = "../paginas/reg_cliente.html";
      //alert('Ir a Registro de Clientes');
      break;
    case 'factura':
      window.location.href = "../paginas/factura.html";
      //alert('Emitir nueva factura');
      break;
    case 'vencidas':

      window.location.href = "../paginas/facturas_vencidas.html";
      //alert('Ver facturas vencidas');
      break;
  }
}



// Esperamos a que el HTML cargue completamente
document.addEventListener("DOMContentLoaded", function () {

    // Capturamos el formulario por su ID
    const formulario = document.getElementById("frmClientes");

    // Escuchamos el evento submit
    formulario.addEventListener("submit", function (e) {

        // Evita que el formulario recargue la página
        e.preventDefault();

        // Capturamos los valores de los inputs
        const cliente = {
            nombres: document.getElementById("nombres").value,
            apellidos: document.getElementById("apellidos").value,
            dni: document.getElementById("dni").value,
            ruc: document.getElementById("ruc").value,
            direccion: document.getElementById("direccion").value,
            correo: document.getElementById("Correo").value,
            telefono: document.getElementById("num_cel").value
        };

        // Guardamos el objeto en LocalStorage
        // Convertimos el objeto a texto con JSON.stringify
        localStorage.setItem("clienteRegistrado", JSON.stringify(cliente));

        // Mensaje de confirmación
        alert("✅ Cliente guardado correctamente en LocalStorage");

        // Opcional: limpiar el formulario
        formulario.reset();
    });

});







/* Crear el arreglo de datos y las funciones para agregar datos, actualizar la tabla y el gráfico 
let datos = [];
let grafico = null;


let registros = JSON.parse(localStorage.getItem("cliente_obj")) || [];
const form = document.getElementById("frmClientes");

form.addEventListener("btn", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombres").value;
  const apellido = document.getElementById("apellidos").value;
  const dni = number(document.getElementById("dni").value);
  const ruc = document.getElementById("ruc").value;
  const direccion = document.getElementById("direccion").value;
  const correo = document.getElementById("correo").value;
  const cod_ciudad = document.getElementById("cod_ciudad").value;
  const telefono = number(document.getElementById("num_cel").value);


  const cliente = {
    nombre: nombre,
    apellido: apellido,
    dni: dni,
    ruc: ruc,
    direccion: direccion,
    correo: correo,
    cod_ciudad: cod_ciudad,
    telefono: telefono
  };

  //registros.push(cliente);
  localStorage.setItem("cliente_obj", JSON.stringify(cliente)); 

  console.log(cliente);

  alert("Cliente registrado exitosamente");
  //form.reset();


});



/*Guardar datos en localStore de Clientes
document.getElementById("btn")
  .addEventListener("click", agregarDato);

function agregarDato() {
  const conceptoInput = document.getElementById("concepto");
  const montoInput = document.getElementById("monto");

  const concepto = conceptoInput.value.trim();
  const monto = parseFloat(montoInput.value);

  if (concepto === "" || isNaN(monto) || monto <= 0) {
    alert("Ingrese un concepto y un monto válido");
    return;
  }

  datos.push({ concepto, monto });

  conceptoInput.value = "";
  montoInput.value = "";

  actualizarTabla();
  actualizarGrafico();
}

*/


function actualizarTabla() {
  const tbody = document.getElementById("tablaDatos");
  tbody.innerHTML = "";

  let total = 0;

  datos.forEach((item, index) => {
    total += item.monto;

    const fila = document.createElement("tr");
    fila.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.concepto}</td>
            <td>${item.monto.toFixed(2)}</td>
        `;
    tbody.appendChild(fila);
  });

  document.getElementById("total").textContent = total.toFixed(2);
}

function actualizarGrafico() {
  const etiquetas = datos.map(d => d.concepto);
  const valores = datos.map(d => d.monto);

  if (grafico) {
    grafico.destroy();
  }

  const ctx = document.getElementById("grafico").getContext("2d");

  grafico = new Chart(ctx, {
    type: "pie",
    data: {
      labels: etiquetas,
      datasets: [{
        data: valores,
        backgroundColor: [
          "#2f6f4e",
          "#4caf50",
          "#81c784",
          "#aed581",
          "#c5e1a5"
        ]
      }]
    },
    options: {
      responsive: true
    }
  });
}

