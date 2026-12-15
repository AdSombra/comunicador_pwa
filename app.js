// Lista de pictogramas (puedes agregar todos los que necesites aquí)
const PICTOGRAMAS = [
  { texto: "Yo",      imagen: "img/yo.png",      emoji: "🙋", categoria: "cat-persona" },
  { texto: "Quiero",  imagen: "img/quiero.png",  emoji: "🤲", categoria: "cat-verbo" },
  { texto: "Ir",      imagen: "img/ir.png",      emoji: "🚶", categoria: "cat-verbo" },
  { texto: "Agua",    imagen: "img/agua.png",    emoji: "💧", categoria: "cat-objeto" },
  { texto: "Comer",   imagen: "img/comer.png",   emoji: "🍎", categoria: "cat-verbo" },
  { texto: "Baño",    imagen: "img/bano.png",    emoji: "🚽", categoria: "cat-objeto" },
  { texto: "Ayuda",   imagen: "img/ayuda.png",   emoji: "🆘", categoria: "cat-social" },
  { texto: "Sí",      imagen: "img/si.png",      emoji: "✅", categoria: "cat-social" },
  { texto: "No",      imagen: "img/no.png",      emoji: "❌", categoria: "cat-social" }
];

let fraseActual = [];
const tablero = document.getElementById("tablero");
const contenedorFrase = document.getElementById("contenedor-frase");

// Función de síntesis de voz en español
function hablar(texto) {
  window.speechSynthesis.cancel(); // Detiene voz anterior si tocan rápido
  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = "es-MX";
  mensaje.rate = 0.95; // Velocidad ligeramente pausada para mayor claridad
  window.speechSynthesis.speak(mensaje);
}

// Renderizar botones en el tablero
PICTOGRAMAS.forEach(picto => {
  const boton = document.createElement("button");
  boton.className = `tarjeta-picto ${picto.categoria}`;

  // Intenta cargar la imagen PNG; si no existe aún, muestra el emoji de respaldo
  const img = document.createElement("img");
  img.src = picto.imagen;
  img.alt = picto.texto;
  img.className = "picto-img";
  img.onerror = () => {
    img.remove();
    const spanEmoji = document.createElement("span");
    spanEmoji.className = "picto-emoji";
    spanEmoji.textContent = picto.emoji;
    boton.insertBefore(spanEmoji, boton.firstChild);
  };

  const etiqueta = document.createElement("span");
  etiqueta.className = "picto-texto";
  etiqueta.textContent = picto.texto;

  boton.appendChild(img);
  boton.appendChild(etiqueta);

  boton.addEventListener("click", () => {
    hablar(picto.texto);
    fraseActual.push(picto);
    actualizarBarraFrase();
  });

  tablero.appendChild(boton);
});

function actualizarBarraFrase() {
  if (fraseActual.length === 0) {
    contenedorFrase.innerHTML = "Toca un pictograma para empezar...";
    return;
  }
  contenedorFrase.innerHTML = "";
  fraseActual.forEach(item => {
    const chip = document.createElement("span");
    chip.className = "mini-picto";
    chip.textContent = `${item.emoji} ${item.texto.toUpperCase()}`;
    contenedorFrase.appendChild(chip);
  });
}

// Botón Leer frase completa
document.getElementById("btn-hablar").addEventListener("click", () => {
  if (fraseActual.length > 0) {
    const oracion = fraseActual.map(p => p.texto).join(" ");
    hablar(oracion);
  }
});

// Botón Borrar frase
document.getElementById("btn-borrar").addEventListener("click", () => {
  fraseActual = [];
  actualizarBarraFrase();
});

// Registrar Service Worker para que funcione SIN INTERNET
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(err => console.log("Error SW:", err));
}