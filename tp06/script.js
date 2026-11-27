// ---------------------------------------------------------------
// 1. Grab the elements we need from the page
// ---------------------------------------------------------------
const snow = document.querySelector("#snow");
const toggle = document.querySelector("#toggle");
const density = document.querySelector("#density");
const densityValue = document.querySelector("#density-value");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let snowing = !reduceMotion;

// ---------------------------------------------------------------
// 2. Helpers
// ---------------------------------------------------------------
function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFlake() {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = "❄";

  flake.style.left = random(0, 100).toFixed(2) + "%";
  flake.style.fontSize = random(9, 26).toFixed(0) + "px";
  flake.style.opacity = random(0.35, 0.95).toFixed(2);
  flake.style.setProperty("--duration", random(7, 17).toFixed(1) + "s");
  flake.style.setProperty("--delay", random(-17, 0).toFixed(1) + "s");
  flake.style.setProperty("--drift", random(-70, 70).toFixed(0) + "px");

  return flake;
}

function setCount(count) {
  while (snow.children.length > count) {
    snow.lastElementChild.remove();
  }
  while (snow.children.length < count) {
    snow.append(createFlake());
  }
}

// ---------------------------------------------------------------
// 3. Keep the page in sync with the controls
// ---------------------------------------------------------------
function sync() {
  const count = Number(density.value);

  densityValue.textContent = count;
  setCount(count);

  snow.classList.toggle("is-off", !snowing);
  toggle.textContent = snowing ? "Turn snow off" : "Turn snow on";
}

toggle.addEventListener("click", function () {
  snowing = !snowing;
  sync();
});

density.addEventListener("input", sync);

// ---------------------------------------------------------------
// 4. Start
// ---------------------------------------------------------------
sync();
