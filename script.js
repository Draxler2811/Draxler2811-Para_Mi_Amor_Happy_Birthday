// Botón para reproducir música
document.getElementById("playBtn").addEventListener("click", () => {
    document.getElementById("bgMusic").play();
    document.getElementById("playBtn").style.display = "none";
});

// Generar fotos en forma de corazón matemático
const heart = document.getElementById("heart");

let fotos = [];
for (let i = 1; i <= 23; i++) {
    fotos.push(`${i}.jpg`);
}

let indexFoto = 0;
for (let t = 0; t < Math.PI * 2; t += 0.15) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    let img = document.createElement("img");
    img.src = fotos[indexFoto % fotos.length];
    indexFoto++;

    img.style.transform = `translate3d(${x * 15}px, ${-y * 15}px, ${(indexFoto % 5) * 30}px)`;
    heart.appendChild(img);
}

// Fondo de estrellas animadas
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let numStars = 150;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1,
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(animateStars);
}
animateStars();

// Mensajes en bucle infinito desde todos lados con efecto 3D
const mensajes = [
    "Eres mi razón de sonreír❤️",
    "Te amo más cada día más Carlitos",
    "Siempre contigo Mis Ojitos Hermosos❤️",
    "Afortunado de Tenerte❤️",
    "Mi niña Hermosa❤️",
    "Mis Ojitos Hermosos❤️",
    "Mi Esposa❤️",
    "Feliz Cumpleaños❤️",
    "23 años ❤️",
    "Mi adoración ❤️",
];

function crearMensaje() {
    const msg = document.createElement("span");
    msg.className = "mensaje";
    msg.textContent = mensajes[Math.floor(Math.random() * mensajes.length)];

    // Elegir lado de salida: 0=izq, 1=der, 2=arriba, 3=abajo
    const lado = Math.floor(Math.random() * 4);

    // Tamaño e inclinación aleatoria
    const size = Math.random() * 1.5 + 0.8;
    const rotacion = (Math.random() - 0.5) * 40;

    msg.style.fontSize = `${size}em`;
    msg.style.transform = `rotateY(${rotacion}deg)`;

    if (lado === 0) {
        msg.style.left = "-200px";
        msg.style.top = `${Math.random() * 100}%`;
        msg.style.animation = "moverDerecha 5s linear forwards";
    } else if (lado === 1) {
        msg.style.left = "110%";
        msg.style.top = `${Math.random() * 100}%`;
        msg.style.animation = "moverIzquierda 5s linear forwards";
    } else if (lado === 2) {
        msg.style.left = `${Math.random() * 100}%`;
        msg.style.top = "-50px";
        msg.style.animation = "moverAbajo 5s linear forwards";
    } else {
        msg.style.left = `${Math.random() * 100}%`;
        msg.style.top = "110%";
        msg.style.animation = "moverArriba 5s linear forwards";
    }

    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 5000);
}

// Crear mensajes cada 500ms (ajusta si quieres más o menos frecuencia)
setInterval(crearMensaje, 500);
