const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const getStartBtn = document.getElementById("getStartBtn");
const fadeOverlay = document.getElementById("fadeOverlay");

let currentSlide = 0;

nextBtn.addEventListener("click", () => {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide++;

  if (currentSlide >= slides.length) currentSlide = slides.length - 1;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");

  if (currentSlide === slides.length - 1) {
    nextBtn.style.display = "none";
  }
});

skipBtn.addEventListener("click", () => {
  fadeTransitionTo("reproductor.html");
});

if (getStartBtn) {
  getStartBtn.addEventListener("click", () => {
    fadeTransitionTo("reproductor.html");
  });
}

function fadeTransitionTo(url) {
  fadeOverlay.classList.add("active");
  setTimeout(() => {
    window.location.href = url;
  }, 800);
}