// 🎵 VARIABLES DEL DOM
const imagen = document.getElementById("img-list");
const btnNext = document.getElementById("next");
const btnRepro = document.getElementById("reproducir");
const listado = document.getElementById("listaCanciones");

//Variables de control
let canciones = [];
let indiceActual = 0;
let audio = new Audio();
let reproduciendo = false;

// Cargar JSON al iniciar
document.addEventListener("DOMContentLoaded", () => {
  fetch("musica.json")
    .then(response => response.json())
    .then(data => {
      console.log("Canciones cargadas:", data.length);
      canciones = data;
      mostrarLista();
      mostrarCancion(indiceActual);
    })
    .catch(error => {
      console.error("Error al cargar canciones:", error);
    });
});

// Mostrar info de la canción actual
function mostrarCancion(indice) {
  const cancion = canciones[indice];
  const img = document.querySelector("#img-list img");
  const titulo = document.querySelector("#img-list .titulo");
  const artista = document.querySelector("#img-list .artista");

  img.src = cancion.caratula;
  img.alt = cancion.nombre;
  titulo.textContent = cancion.nombre;
  artista.textContent = cancion.artista;
}

// Cambiar a la siguiente canción
btnNext.addEventListener("click", () => {
  indiceActual = (indiceActual + 1) % canciones.length;
  mostrarCancion(indiceActual);

  if (reproduciendo) {
    reproducirNuevaCancion();
  }
});

// Mostrar lista de canciones
function mostrarLista() {
  listado.innerHTML = "";

  canciones.forEach((cancion) => {
    const div = document.createElement("div");
    div.classList.add("cancion");

    div.innerHTML = `
      <span>${cancion.id}</span>
      <div>
        <p class="title">${cancion.nombre}</p>
        <p class="duration">${cancion.duracion}</p>
      </div>
    `;

    // Reproducir al hacer clic en una canción
    div.addEventListener("click", () => {
      indiceActual = cancion.id - 1;
      mostrarCancion(indiceActual);
      reproducirNuevaCancion();
    });

    listado.appendChild(div);
  });

  console.log("Total canciones mostradas:", canciones.length);
}

// Reproducir o pausar canción actual
function reproducirCancion() {
  if (reproduciendo) {
    audio.pause();
    reproduciendo = false;
    btnRepro.textContent = " Reproducir";
  } else {
    reproducirNuevaCancion();
  }
}

// Reproduce desde cero la canción actual
function reproducirNuevaCancion() {
  const cancion = canciones[indiceActual];

  audio.pause();
  audio = new Audio(cancion.cancion);
  audio.play();

  reproduciendo = true;
  btnRepro.textContent = " Pausar";

  audio.addEventListener("ended", () => {
    btnNext.click(); // pasar automáticamente a la siguiente
  });
}

// Evento del botón de reproducción
btnRepro.addEventListener("click", reproducirCancion);
