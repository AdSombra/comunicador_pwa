// Catálogo organizado por categorías con pictogramas oficiales de ARASAAC
const DATOS_TABLERO = {
  "Básicos": [
    { texto: "Yo",      imagen: "https://static.arasaac.org/pictograms/6632/6632_300.png",   emoji: "🙋", categoria: "cat-persona" },
    { texto: "Quiero",  imagen: "https://static.arasaac.org/pictograms/5441/5441_300.png",   emoji: "🤲", categoria: "cat-verbo" },
    { texto: "No quiero", imagen: "https://static.arasaac.org/pictograms/6156/6156_300.png", emoji: "🙅", categoria: "cat-verbo" },
    { texto: "Ayuda",   imagen: "https://static.arasaac.org/pictograms/32648/32648_300.png", emoji: "🆘", categoria: "cat-social" },
    { texto: "Sí",      imagen: "https://static.arasaac.org/pictograms/5584/5584_300.png",   emoji: "✅", categoria: "cat-social" },
    { texto: "No",      imagen: "https://static.arasaac.org/pictograms/5526/5526_300.png",   emoji: "❌", categoria: "cat-social" },
    { texto: "Más",     imagen: "https://static.arasaac.org/pictograms/5508/5508_300.png",   emoji: "➕", categoria: "cat-social" },
    { texto: "Listo",   imagen: "https://static.arasaac.org/pictograms/34176/34176_300.png", emoji: "🏁", categoria: "cat-social" },
    { texto: "Gracias", imagen: "https://static.arasaac.org/pictograms/6617/6617_300.png",   emoji: "🙏", categoria: "cat-social" }
  ],
  "Necesidades": [
    { texto: "Agua",    imagen: "https://static.arasaac.org/pictograms/2248/2248_300.png",   emoji: "💧", categoria: "cat-objeto" },
    { texto: "Comer",   imagen: "https://static.arasaac.org/pictograms/6456/6456_300.png",   emoji: "🍎", categoria: "cat-verbo" },
    { texto: "Baño",    imagen: "https://static.arasaac.org/pictograms/6929/6929_300.png",   emoji: "🚽", categoria: "cat-objeto" },
    { texto: "Ir",      imagen: "https://static.arasaac.org/pictograms/6542/6542_300.png",   emoji: "🚶", categoria: "cat-verbo" },
    { texto: "Jugar",   imagen: "https://static.arasaac.org/pictograms/23392/23392_300.png", emoji: "🧸", categoria: "cat-verbo" },
    { texto: "Descansar", imagen: "https://static.arasaac.org/pictograms/6479/6479_300.png", emoji: "🛋️", categoria: "cat-verbo" }
  ],
  "Emociones": [
    { texto: "Feliz",     imagen: "https://static.arasaac.org/pictograms/35533/35533_300.png", emoji: "😊", categoria: "cat-emocion" },
    { texto: "Triste",    imagen: "https://static.arasaac.org/pictograms/35545/35545_300.png", emoji: "😢", categoria: "cat-emocion" },
    { texto: "Enojado",   imagen: "https://static.arasaac.org/pictograms/35539/35539_300.png", emoji: "😠", categoria: "cat-emocion" },
    { texto: "Cansado",   imagen: "https://static.arasaac.org/pictograms/35537/35537_300.png", emoji: "😫", categoria: "cat-emocion" },
    { texto: "Asustado",  imagen: "https://static.arasaac.org/pictograms/35535/35535_300.png", emoji: "😨", categoria: "cat-emocion" },
    { texto: "Me duele",  imagen: "https://static.arasaac.org/pictograms/2368/2368_300.png",   emoji: "🤕", categoria: "cat-emocion" }
  ]
};

let categoriaActual = "Básicos";
let fraseActual = [];

const tablero = document.getElementById("tablero");
const contenedorFrase = document.getElementById("contenedor-frase");
const tabsContainer = document.getElementById("tabs-categorias");

// Síntesis de voz con resaltado visual opcional
function hablar(texto, elementoVisual = null) {
  window.speechSynthesis.cancel();
  document.querySelectorAll(".hablando").forEach(el => el.classList.remove("hablando"));

  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = "es-MX";
  mensaje.rate = 0.95;

  if (elementoVisual) {
    elementoVisual.classList.add("hablando");
    mensaje.onend = () => elementoVisual.classList.remove("hablando");
    mensaje.onerror = () => elementoVisual.classList.remove("hablando");
  }

  window.speechSynthesis.speak(mensaje);
}

// Renderizar pestañas de categorías
function renderizarTabs() {
  tabsContainer.innerHTML = "";
  Object.keys(DATOS_TABLERO).forEach(cat => {
    const btn = document.createElement("button");
    btn.className = `tab-btn ${cat === categoriaActual ? "activo" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      categoriaActual = cat;
      renderizarTabs();
      renderizarTablero();
    });
    tabsContainer.appendChild(btn);
  });
}

// Renderizar tarjetas del tablero activo
function renderizarTablero() {
  tablero.innerHTML = "";
  const lista = DATOS_TABLERO[categoriaActual] || [];

  lista.forEach(picto => {
    const boton = document.createElement("button");
    boton.className = `tarjeta-picto ${picto.categoria}`;

    const spanEmoji = document.createElement("span");
    spanEmoji.className = "picto-emoji";
    spanEmoji.textContent = picto.emoji;
    boton.appendChild(spanEmoji);

    const img = new Image();
    img.src = picto.imagen;
    img.alt = picto.texto;
    img.className = "picto-img";
    img.onload = () => spanEmoji.replaceWith(img);

    const etiqueta = document.createElement("span");
    etiqueta.className = "picto-texto";
    etiqueta.textContent = picto.texto;
    boton.appendChild(etiqueta);

    boton.addEventListener("click", () => {
      hablar(picto.texto, boton);
      fraseActual.push(picto);
      actualizarBarraFrase();
    });

    tablero.appendChild(boton);
  });
}

// Actualizar la tira superior con mini-pictogramas interactivos
function actualizarBarraFrase() {
  if (fraseActual.length === 0) {
    contenedorFrase.innerHTML = '<span class="placeholder-frase">Toca los pictogramas para armar tu mensaje...</span>';
    return;
  }

  contenedorFrase.innerHTML = "";
  fraseActual.forEach((item, index) => {
    const chip = document.createElement("div");
    chip.className = "chip-picto";
    chip.title = "Toca para quitar esta palabra";

    const spanEmoji = document.createElement("span");
    spanEmoji.className = "chip-emoji";
    spanEmoji.textContent = item.emoji;
    chip.appendChild(spanEmoji);

    const img = new Image();
    img.src = item.imagen;
    img.alt = item.texto;
    img.onload = () => spanEmoji.replaceWith(img);

    const texto = document.createElement("span");
    texto.textContent = item.texto;
    chip.appendChild(texto);

    // Tocar un pictograma en la barra superior lo elimina individualmente
    chip.addEventListener("click", () => {
      fraseActual.splice(index, 1);
      actualizarBarraFrase();
    });

    contenedorFrase.appendChild(chip);
  });

  // Desplaza automáticamente al final si la frase es larga
  contenedorFrase.scrollLeft = contenedorFrase.scrollWidth;
}

// Botón Leer frase completa
document.getElementById("btn-hablar").addEventListener("click", () => {
  if (fraseActual.length > 0) {
    const oracion = fraseActual.map(p => p.texto).join(" ");
    hablar(oracion, contenedorFrase);
  }
});

// Botón Deshacer (borra el último)
document.getElementById("btn-retroceso").addEventListener("click", () => {
  if (fraseActual.length > 0) {
    fraseActual.pop();
    actualizarBarraFrase();
  }
});

// Botón Borrar todo
document.getElementById("btn-borrar").addEventListener("click", () => {
  fraseActual = [];
  actualizarBarraFrase();
});

// Selector de tamaño de cuadrícula (2x2, 3x3, 4x4)
document.querySelectorAll(".btn-grid").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-grid").forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    tablero.className = `cuadricula-pictogramas cols-${btn.dataset.cols}`;
  });
});

// Inicializar app
renderizarTabs();
renderizarTablero();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(err => console.log("Error SW:", err));
}