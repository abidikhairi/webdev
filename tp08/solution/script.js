// Pixel Pet : corrigé (étapes 1 à 6)

let food = 80;
let joy = 80;
let energy = 80;
let age = 0;

// ÉTAPE 1 : sélectionner les éléments
const pet = document.querySelector("#pet");
const message = document.querySelector("#message");
const foodBar = document.querySelector("#food-bar");
const joyBar = document.querySelector("#joy-bar");
const energyBar = document.querySelector("#energy-bar");
const foodValue = document.querySelector("#food-value");
const joyValue = document.querySelector("#joy-value");
const energyValue = document.querySelector("#energy-value");
const ageText = document.querySelector("#age");
const feedButton = document.querySelector("#feed-btn");
const playButton = document.querySelector("#play-btn");
const sleepButton = document.querySelector("#sleep-btn");
const restartButton = document.querySelector("#restart-btn");

// ÉTAPE 2 : afficher les données
function render() {
  foodBar.value = food;
  joyBar.value = joy;
  energyBar.value = energy;
  foodValue.textContent = food;
  joyValue.textContent = joy;
  energyValue.textContent = energy;
  ageText.textContent = age;
  pet.textContent = getMood();
}

// ÉTAPE 3 : les actions
function clamp(n) {
  if (n > 100) {
    return 100;
  }
  if (n < 0) {
    return 0;
  }
  return n;
}

function update(foodChange, joyChange, energyChange) {
  food = clamp(food + foodChange);
  joy = clamp(joy + joyChange);
  energy = clamp(energy + energyChange);
  checkGameOver();
  render();
}

feedButton.addEventListener("click", function () {
  message.textContent = "Miam !";
  update(15, 0, -5);
});

playButton.addEventListener("click", function () {
  if (energy <= 15) {
    message.textContent = "Trop fatigué pour jouer...";
    return;
  }
  message.textContent = "C'était amusant !";
  update(-10, 15, -15);
});

sleepButton.addEventListener("click", function () {
  message.textContent = "Zzz...";
  update(-10, 0, 30);
});

// ÉTAPE 4 : l'humeur
function isDead() {
  return food === 0 || joy === 0 || energy === 0;
}

function getMood() {
  if (isDead()) {
    return "👻";
  } else if (food < 25 || joy < 25 || energy < 25) {
    return "😿";
  } else if ((food + joy + energy) / 3 >= 70) {
    return "😸";
  } else {
    return "🐱";
  }
}

// ÉTAPE 5 : le temps passe
function tick() {
  age = age + 1;
  update(-4, -3, -2);
}

let timer = setInterval(tick, 3000);

// ÉTAPE 6 : fin de partie et nouvelle partie
function setButtons(disabled) {
  feedButton.disabled = disabled;
  playButton.disabled = disabled;
  sleepButton.disabled = disabled;
}

function checkGameOver() {
  if (isDead()) {
    clearInterval(timer);
    setButtons(true);
    restartButton.hidden = false;
    message.textContent = "Partie terminée ! Âge atteint : " + age + ".";
  }
}

restartButton.addEventListener("click", function () {
  food = 80;
  joy = 80;
  energy = 80;
  age = 0;
  setButtons(false);
  restartButton.hidden = true;
  message.textContent = "Rebonjour !";
  timer = setInterval(tick, 3000);
  render();
});

render();
