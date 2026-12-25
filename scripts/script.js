const intro = document.querySelector("#intro");
const letter = document.querySelector("#letter");
const envelope = document.querySelector("#openLetter");
const openButton = document.querySelector("#openButton");
const closeButton = document.querySelector("#closeLetter");
const heartsContainer = document.querySelector("#hearts");
const bookPages = document.querySelector("#bookPages");
const pages = [...document.querySelectorAll(".book-page")];
const previousButton = document.querySelector("#previousPage");
const nextButton = document.querySelector("#nextPage");
const currentPageLabel = document.querySelector("#currentPage");
const totalPagesLabel = document.querySelector("#totalPages");
let currentPage = 0;
let isTurningPage = false;

function openLetter() {
  if (letter.classList.contains("visible")) return;
  envelope.classList.add("open");

  window.setTimeout(() => {
    intro.classList.add("hidden");
    letter.classList.add("visible");
    letter.setAttribute("aria-hidden", "false");
    closeButton.classList.add("visible");
    updateNavigation();
    createHeartBurst(18);
  }, 650);
}

function closeLetter() {
  letter.classList.remove("visible");
  letter.setAttribute("aria-hidden", "true");
  closeButton.classList.remove("visible");

  window.setTimeout(() => {
    intro.classList.remove("hidden");
    envelope.classList.remove("open");
  }, 500);
}

function updateNavigation() {
  currentPageLabel.textContent = String(currentPage + 1);
  totalPagesLabel.textContent = String(pages.length);
  previousButton.disabled = currentPage === 0 || isTurningPage;
  nextButton.disabled = currentPage === pages.length - 1 || isTurningPage;
}

function turnPage(direction) {
  if (isTurningPage) return;

  const nextIndex = currentPage + direction;
  if (nextIndex < 0 || nextIndex >= pages.length) return;

  isTurningPage = true;
  const current = pages[currentPage];
  const next = pages[nextIndex];
  const video = current.querySelector("video");
  if (video) video.pause();

  next.classList.remove("turned-forward", "turned-back");
  next.classList.add("under");
  current.classList.add(direction > 0 ? "turn-forward" : "turn-back");
  updateNavigation();

  window.setTimeout(() => {
    current.classList.remove("active", "turn-forward", "turn-back");
    current.classList.add(direction > 0 ? "turned-forward" : "turned-back");
    current.setAttribute("aria-hidden", "true");
    next.classList.remove("under");
    next.classList.add("active");
    next.setAttribute("aria-hidden", "false");
    currentPage = nextIndex;
    isTurningPage = false;
    letter.scrollLeft = 0;
    updateNavigation();
  }, 740);
}

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.35 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${10 + Math.random() * 18}px`;
  heart.style.setProperty("--duration", `${7 + Math.random() * 8}s`);
  heart.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
  heart.style.setProperty("--rotation", `${-100 + Math.random() * 200}deg`);
  heart.style.setProperty("--opacity", `${0.25 + Math.random() * 0.5}`);
  heartsContainer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function createHeartBurst(count) {
  for (let i = 0; i < count; i += 1) {
    window.setTimeout(createHeart, i * 55);
  }
}

openButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
previousButton.addEventListener("click", () => turnPage(-1));
nextButton.addEventListener("click", () => turnPage(1));

window.addEventListener("keydown", (event) => {
  if (!letter.classList.contains("visible")) return;
  if (event.key === "ArrowRight") turnPage(1);
  if (event.key === "ArrowLeft") turnPage(-1);
});

let touchStartX = 0;
bookPages.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

bookPages.addEventListener("touchend", (event) => {
  const target = event.target;
  if (target instanceof Element && target.closest("video, button")) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 60) turnPage(distance < 0 ? 1 : -1);
}, { passive: true });

window.setInterval(createHeart, 900);
