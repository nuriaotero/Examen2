// ===== SALUDO =====
const saludoBtn = document.getElementById("saludoBtn");
if (saludoBtn) {
    saludoBtn.addEventListener("click", () => {
        alert("¡Hola! Bienvenido a la página.");
    });
}

// ===== FORMULARIO =====
const formulario = document.getElementById("formulario");
if (formulario) {
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const correo = document.getElementById("correo").value;

        document.getElementById("resultado").innerHTML = `
            <strong>Datos ingresados:</strong><br>
            Nombre: ${nombre}<br>
            Correo: ${correo}
        `;
    });
}

// ===== MOSTRAR / OCULTAR ACTORES =====
const toggleActor = document.getElementById("toggleActor");
const actorDiv = document.querySelector(".actor_list");

if (toggleActor && actorDiv) {
    toggleActor.addEventListener("click", () => {
        actorDiv.style.display =
            actorDiv.style.display === "none" || actorDiv.style.display === ""
                ? "block"
                : "none";
    });
}

// ===== API REST COUNTRIES =====
const listaPaises = document.getElementById("listaPaises");

if (listaPaises) {
    fetch("https://restcountries.com/v3.1/all?fields=name")
        .then(res => res.json())
        .then(data => {
            data.forEach(pais => {
                const li = document.createElement("li");
                li.textContent = pais.name.common;
                listaPaises.appendChild(li);
            });
        })
        .catch(err => console.error(err));
}
