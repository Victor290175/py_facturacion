let registros = JSON.parse(localStorage.getItem("registros")) || [];
const form = document.getElementById("frmClientes")

form.addEventListener("submit", function (e) {

    const vnombre = document.getElementById("nombre");
    const vapellido = document.getElementById("apellidos");
    const vdni = document.getElementById("dni");
    const vruc = document.getElementById("ruc");
    const vdireccion = document.getElementById("direccion");
    const vcorreo = document.getElementById("correo");
    const vcodciudad = document.getElementById("cod_ciudad");
    const vcelular = document.getElementById("num_celular");

    const cliente = {
        nom: vnombre,
        ape: vapellido,
        dni: vdni,
        ruc: vruc,
        dir: vdireccion,
        corr: vcorreo,
        cod: vcodciudad,
        cel: vcelular
    };

    registros.push(cliente);
    localStorage.setItem("registros", JSON.stringify(registros));
    form.reset();
})





