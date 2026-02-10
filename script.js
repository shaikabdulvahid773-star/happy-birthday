window.addEventListener("load", function () {
  const iframe = document.querySelector("iframe");

  // Wait a bit so music.html is fully loaded
  setTimeout(() => {
    if (localStorage.getItem("wasMusicStarted") === "true") {
      iframe.contentWindow.postMessage("PLAY_MUSIC", "*");
    }
  }, 500);
});


// ============ FALLING ROSE PETALS ============
function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.innerHTML = "🌹";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = Math.random() * 4 + 3 + "s";
  document.querySelector(".petals-container").appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 6000);
}
setInterval(createPetal, 700);
function startMusicThenMagic() {
  const iframe = document.querySelector("iframe");
  iframe.contentWindow.postMessage("PLAY_MUSIC", "*");

  // Then run your normal magic
  showMessage();
}


// ============ SHOW MESSAGE + TRIGGER MUSIC IN IFRAME + EFFECTS ============
function showMessage() {
  document.getElementById("surprise").classList.remove("hidden");

  // Tell hidden iframe to start music
  const iframe = document.querySelector("iframe");
  iframe.contentWindow.postMessage("PLAY_MUSIC", "*");

  // Trigger gold shimmer
  const shimmer = document.querySelector(".shimmer-overlay");
  shimmer.classList.add("shimmer-active");

  setTimeout(() => {
    shimmer.classList.remove("shimmer-active");
  }, 1200);

  // Sparkles burst
  for (let i = 0; i < 20; i++) createSparkle();

  // Love bubbles rise
  for (let i = 0; i < 15; i++) createBubble();

  // Heart confetti rain
  for (let i = 0; i < 30; i++) createConfetti();
}

// ============ SECRET MESSAGE POP-UP ============
function openSecret() {
  document.getElementById("secret").classList.remove("hidden");
}

function closeSecret() {
  document.getElementById("secret").classList.add("hidden");
}

function closeSurprise() {
  document.getElementById("surprise").classList.add("hidden");
}

// ============ CREATE SPARKLES ============
function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.innerHTML = "✨";
  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 60 + "vh";
  sparkle.style.animationDuration = Math.random() * 1 + 1 + "s";
  document.querySelector(".sparkles-container").appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 1500);
}

// ============ CREATE LOVE BUBBLES ============
function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");
  bubble.innerHTML = "💖";
  bubble.style.left = Math.random() * 100 + "vw";
  bubble.style.animationDuration = Math.random() * 2 + 2 + "s";
  document.querySelector(".bubbles-container").appendChild(bubble);

  setTimeout(() => {
    bubble.remove();
  }, 3000);
}

// ============ CREATE HEART CONFETTI ============
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.classList.add("confetti");

  const hearts = ["💖", "💗", "💕", "💞", "💘"];
  confetti.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

  confetti.style.left = Math.random() * 100 + "vw";
  confetti.style.top = "-10px";
  confetti.style.animationDuration = Math.random() * 1.5 + 1.5 + "s";

  document.querySelector(".confetti-container").appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, 2500);
}
