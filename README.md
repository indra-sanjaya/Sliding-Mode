🌈 Auto & Manual Infinite Sliding Carousel

A smooth, modern horizontal sliding carousel that supports:

✅ Continuous automatic scrolling

🖱️ Manual scroll (mouse, trackpad, touch)

♾️ Seamless infinite looping

🧠 Smart pause on interaction

🎨 Per-slide gradient styling using CSS variables

Built using pure HTML, CSS, and JavaScript — no libraries, no dependencies.

✨ Features

Infinite auto-scroll using requestAnimationFrame
Manual scrolling enabled without breaking auto-scroll
Pauses automatically when user interacts
Resumes smoothly after interaction
No jitter or snap-back
Responsive and lightweight

📁 Project Structure
/
├── index.html
├── style.css
├── script.js
└── README.md

🧩 How It Works
1️⃣ Infinite Loop Logic

The carousel clones all slides once and appends them to the end:

slides.forEach(slide => {
  slider.appendChild(slide.cloneNode(true));
});


When the scroll reaches halfway (original + clones), it resets silently:

if (slider.scrollLeft >= slider.scrollWidth / 2) {
  slider.scrollLeft = 0;
}


This creates a seamless infinite loop with no visible jump.

2️⃣ Auto-Scroll Engine

Uses requestAnimationFrame instead of setInterval for smoother animation:

slider.scrollLeft += speed;


This keeps scrolling synced with the browser’s refresh rate.

3️⃣ Manual + Auto Scroll Harmony

Auto-scroll pauses when the user interacts (wheel, touch, mouse), then resumes:

isPaused = true;
setTimeout(() => isPaused = false, 1200);


This prevents fighting between user input and animation.

🎨 Styling Highlights

Each slide uses a CSS variable for its background:

background: var(--clr);


Subtle scale animation on hover:

.slide {
  transform: scale(0.95);
}

.slide:hover {
  transform: scale(1.0055);
}


Scrollbars are hidden for a clean UI.

🚀 Getting Started

Clone or download the project
Open index.html in your browser
Done — no build steps required ✨

🛠 Customization
Option	Where	Example
Scroll speed	script.js	let speed = 1;
Slide size	style.css	flex: 0 0 300px;
Pause delay	script.js	setTimeout(..., 1200)
Gradients	index.html	--clr: linear-gradient(...)
💡 Use Cases

Product carousels

Portfolio showcases

Brand highlights

Landing page sections

Netflix / Apple-style sliders

📜 License

Free to use, modify, and adapt for personal or commercial projects.
