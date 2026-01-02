const slider = document.getElementById("slider");
const slides = Array.from(slider.children);
let speed = 1;
let isPaused = false;
let resumeTimeout;

// Clone slides once
slides.forEach(slide => {
  slider.appendChild(slide.cloneNode(true));
});

function autoScroll() {
  if (!isPaused) {
    slider.scrollLeft += speed;

    if (slider.scrollLeft >= slider.scrollWidth / 2) {
      slider.scrollLeft = 0;
    }
  }
  requestAnimationFrame(autoScroll);
}

// --- MANUAL INTERACTION HANDLING ---
function pauseAutoScroll() {
  isPaused = true;
  clearTimeout(resumeTimeout);
  resumeTimeout = setTimeout(() => {
    isPaused = false;
  }, 1200);
}

slider.addEventListener("wheel", pauseAutoScroll);
slider.addEventListener("touchstart", pauseAutoScroll);
slider.addEventListener("mousedown", pauseAutoScroll);

// Optional: pause on hover
slider.addEventListener("mouseenter", () => isPaused = true);
slider.addEventListener("mouseleave", () => isPaused = false);

autoScroll();
