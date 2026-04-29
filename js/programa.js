// Escuchamos el evento "submit" del formulario
document.getElementById('miFormulario').addEventListener('submit', function(event) {
    // Evitamos que la página se recargue
    event.preventDefault();

    // 1. Capturamos los valores
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const correo = document.getElementById('correo').value;
    const edad = document.getElementById('edad').value;
    const genero = document.getElementById('genero').value;
    
    // Para el radio button, buscamos el que esté marcado
    const preferenciaCheck = document.querySelector('input[name="preferencia"]:checked');
    const preferencia = preferenciaCheck ? preferenciaCheck.value : "Ninguna seleccionada";
    
    const descripcion = document.getElementById('descripcion').value;

    // 2. Construimos el mensaje
    const mensaje = `
        <b>Nombre Completo:</b> ${nombre} ${apellido}<br>
        <b>Correo:</b> ${correo}<br>
        <b>Edad:</b> ${edad} años<br>
        <b>Género:</b> ${genero}<br>
        <b>Preferencia:</b> ${preferencia}<br>
        <b>Sobre mí:</b> ${descripcion}
    `;

    // 3. Mostramos el contenedor y los datos
    const contenedor = document.getElementById('resultado');
    document.getElementById('res_texto').innerHTML = mensaje;
    contenedor.style.display = 'block';
});