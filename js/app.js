// 🎵 === VARIABLES DEL DOM ===
const albumImage = document.getElementById('laImg');
const nombreTitle = document.getElementById('songTitle');
const nameArtist = document.getElementById('songArtist');
const btnPlay = document.getElementById('btnPlay');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const volumeSlider = document.getElementById('volume');
const timeStart = document.getElementById('timeStart');
const timeFinal = document.getElementById('timeEnd');
const progressBar = document.querySelector('.progress-bar');
const btnLove = document.querySelector('.bi-heart').parentElement;

// === VARIABLES GLOBALES ===
let canciones = [];
let index = 0;
let audio = new Audio();
let reproduciendo = false;
let favoritos = []; // Lista de canciones favoritas

// === CARGAR LAS CANCIONES DESDE EL JSON ===
document.addEventListener('DOMContentLoaded', () => {
  fetch('musica.json')
    .then(response => response.json())
    .then(data => {
      canciones = data;
      cargarCancion(index);
    })
    .catch(err => console.error('Error al cargar JSON:', err));
});

// === FUNCIÓN PARA CARGAR UNA CANCIÓN ===
function cargarCancion(indice) {
  const cancion = canciones[indice];
  if (!cancion) return;

  nombreTitle.textContent = cancion.nombre;
  nameArtist.textContent = cancion.artista;
  albumImage.src = cancion.caratula;
  audio.src = cancion.cancion;

  // Cuando el audio esté listo
  audio.onloadedmetadata = () => {
    timeFinal.textContent = formatoTiempo(audio.duration);
  };

  // Actualizamos el estado visual
  resetProgreso();

  // Verificar si es favorita
  const esFavorita = favoritos.some(song => song.id === cancion.id);
  btnLove.innerHTML = esFavorita
    ? '<i class="bi bi-heart-fill text-danger"></i>'
    : '<i class="bi bi-heart"></i>';
}

// === BOTÓN PLAY / PAUSA ===
btnPlay.addEventListener('click', () => {
  if (!reproduciendo) {
    audio.play();
    btnPlay.innerHTML = '<i class="bi bi-pause-fill"></i>';
    reproduciendo = true;
    actualizarProgreso();
  } else {
    audio.pause();
    btnPlay.innerHTML = '<i class="bi bi-play-fill"></i>';
    reproduciendo = false;
  }
});

// === ANTERIOR ===
btnPrev.addEventListener('click', () => {
  index = (index === 0) ? canciones.length - 1 : index - 1;
  cargarCancion(index);
  if (reproduciendo) audio.play();
});

// === SIGUIENTE ===
btnNext.addEventListener('click', siguienteCancion);