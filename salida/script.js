const screen = document.getElementById("screen");
const progressBar = document.getElementById("progressBar");

let step = 0;

let respuestas = {
    estado: "",
    disponibilidad: "",
    plan: ""
};

const preguntas = [
    {
        texto: "¿Cómo estuvo tu día?",
        key: "estado",
        opciones: ["😎 Increíble", "🙂 Normal", "😴 Cansado"]
    },
    {
        texto: "¿Estás libre hoy?",
        key: "disponibilidad",
        opciones: ["✅ Sí", "🤔 Tal vez", "❌ No"]
    },
    {
        texto: "¿Qué te provoca más?",
        key: "plan",
        opciones: ["🎮 Diversión", "🌳 Aire libre", "🍔 Comida rápida", "🥩 Algo más serio"]
    }
];

function renderPregunta() {
    if (step < preguntas.length) {
        const pregunta = preguntas[step];

        progressBar.style.width = (step / preguntas.length) * 100 + "%";

        screen.innerHTML = `
            <div class="fade">
                <h2>${pregunta.texto}</h2>
                ${pregunta.opciones.map(op =>
                    `<div class="option" onclick="seleccionar('${pregunta.key}','${op}')">${op}</div>`
                ).join("")}
            </div>
        `;
    } else {
        mostrarAnalisis();
    }
}

function seleccionar(key, valor) {
    respuestas[key] = valor;
    step++;
    renderPregunta();
}

function mostrarAnalisis() {
    progressBar.style.width = "100%";

    screen.innerHTML = `
        <div class="fade">
            <h2>🔎 Analizando respuestas...</h2>
            <p>Procesando datos sociales...</p>
        </div>
    `;

    setTimeout(() => {
        mostrarResultado();
    }, 2500);
}

function mostrarResultado() {

    let recomendacion = "";

    if (respuestas.plan.includes("🍔")) {
        recomendacion = "Hamburguesa + buena compañía.";
    } else if (respuestas.plan.includes("🌳")) {
        recomendacion = "Paseo al parque y conversación interesante.";
    } else if (respuestas.plan.includes("🥩")) {
        recomendacion = "Restaurante elegante con ambiente top.";
    } else {
        recomendacion = "Actividad divertida con energía alta.";
    }

    screen.innerHTML = `
        <div class="fade">
            <h2>🎯 Resultado Final</h2>
            <p><strong>Estado detectado:</strong> ${respuestas.estado}</p>
            <p><strong>Disponibilidad:</strong> ${respuestas.disponibilidad}</p>
            <p><strong>Plan ideal:</strong> ${recomendacion}</p>
            <br>
            <h3>🔥 Alta probabilidad de que aceptes una salida conmigo.</h3>
            <br>
            <div class="option" onclick="enviarWhatsApp()">🚀 Enviar Resultado al Servidor</div>
        </div>
    `;
}

function enviarWhatsApp() {

    const numero = "573215846854"; // CAMBIA ESTO

    const mensaje = `
Hola 😎

El sistema analizó tus respuestas:

Estado: ${respuestas.estado}
Disponibilidad: ${respuestas.disponibilidad}
Preferencia: ${respuestas.plan}

Resultado: Alta probabilidad de que aceptes salir conmigo 🔥
`;

    const mensajeCodificado = encodeURIComponent(mensaje);

    window.open(`https://wa.me/${numero}?text=${mensajeCodificado}`, "_blank");
}

renderPregunta();