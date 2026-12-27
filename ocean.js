const button = document.querySelector("#motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const scene = document.querySelector(".scene");
const ocean = document.querySelector(".ocean");
const glints = document.querySelector(".glints");

for (let i = 0; i < 88; i++) {
  const dot = document.createElement("i");
  dot.style.left = Math.random() * 100 + "%";
  dot.style.top =
    (i < 44
      ? Math.random() * 100
      : i < 66
        ? Math.random() * 32
        : 82 + Math.random() * 15) + "%";
  dot.style.animationDelay = -Math.random() * 9 + "s";
  (i < 44 ? ocean : glints).append(dot);
}
for (let i = 0; i < 5; i++) {
  const fish = new Image();
  fish.src = "assets/fish.svg";
  fish.alt = "";
  fish.style.top = 12 + i * 2 + "%";
  fish.style.animationDelay = -(i * 1.4 + 2) + "s";
  ocean.append(fish);
}

function parallax() {
  const offset = innerWidth > 760 ? Math.min(scrollY * 0.08, 60) : 0;
  scene.style.setProperty("--scroll", offset + "px");
}
function setPaused(paused) {
  document.body.classList.toggle("paused", paused);
  document.body.classList.toggle("playing", !paused);
  button.title = paused ? "Play animation" : "Pause animation";
  button.setAttribute("aria-label", button.title);
  if (paused) {
    removeEventListener("scroll", parallax);
    scene.style.removeProperty("--scroll");
  } else {
    addEventListener("scroll", parallax, { passive: true });
    parallax();
  }
}
button.hidden = false;
button.onclick = () => setPaused(!document.body.classList.contains("paused"));
reduced.onchange = () => setPaused(reduced.matches);
setPaused(reduced.matches);
