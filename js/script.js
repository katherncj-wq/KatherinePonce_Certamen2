const formulario = document.getElementById("formulario");
const registros = document.getElementById("registros");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = formulario.querySelector('input[type="text"]').value;
    const correo = formulario.querySelector('input[type="email"]').value;
    const producto = formulario.querySelector("select").value;

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${nombre}</h3>
        <p><strong>Producto:</strong> ${producto}</p>
        <p><strong>Correo:</strong> ${correo}</p>
    `;

    registros.appendChild(card);

    formulario.reset();
});