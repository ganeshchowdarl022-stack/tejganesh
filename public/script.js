// ============ EDIT THESE ============

// The secret number she types to unlock the page (change it here any time)
const SECRET_NUMBER = "1011";

// Where "I'd like that" sends her reply. Use ONE of these:
const REPLY_EMAIL = "ganeshchowdari@outlook.com"; // her answer opens an email to you
const REPLY_WHATSAPP = "";                  // optional: country code + number, no "+" (e.g. "919876543210"). If set, it is used instead of email.

// Photos in the "photos" folder, each with its own caption
const PHOTOS = [
  { src: "photos/1.jpeg", caption: "Na Past Niku Telusu" },
  { src: "photos/2.jpeg", caption: "Ninnu kalavadaniki Entho mandhini dativachanu " },
  { src: "photos/3.jpeg", caption: "Nitho kalisina konni Moments,Matladina time Na lyf lo Best Moments Ave" },
  { src: "photos/4.jpeg", caption: "Nenu Niku Na istam,Na prema Ni Confess chedham Anukunna" },
  { src: "photos/5.jpeg", caption: "Na Good ye kadhu Na bad kuda chupinchali Anukunna" },
  { src: "photos/6.jpeg", caption: "Mi Nanna antha Kakapoina Mi Nanna ninnu ala chusukunnado Nenu ala chuskunta" },
  { src: "photos/7.jpeg", caption: "Life long Happy ga chusukunta Be with Me Kusuma" },
  { src: "photos/8.jpeg", caption: "Nuvvu ok ante Idharam Kalisi fight chedham ,Hope You will Accept My Luv" }
];

// Music file in the "music" folder ("" for no music)
const MUSIC = "music/song.mp3";

// ====================================

const form = document.getElementById("unlockForm");
const passwordInput = document.getElementById("password");
const gateMessage = document.getElementById("gateMessage");
const gate = document.getElementById("gate");
const story = document.getElementById("story");
const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const welcomePopup = document.getElementById("welcomePopup");
const yesButton = document.getElementById("yesButton");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const secret = passwordInput.value.trim();
  if (!/^\d+$/.test(secret)) {
    gateMessage.textContent = "Please enter the secret number.";
    passwordInput.focus();
    return;
  }
  if (secret !== SECRET_NUMBER) {
    gateMessage.textContent = "That isn't the secret number. Try again ❤️";
    passwordInput.focus();
    return;
  }
  gateMessage.textContent = "";
  welcomePopup.classList.remove("hidden");
});

document.getElementById("welcomeContinue").addEventListener("click", () => {
  welcomePopup.classList.add("hidden");
  gate.classList.add("hidden");
  story.classList.remove("hidden");
  window.scrollTo(0, 0);
  loadContent();
  setupReply();
  startHearts();
  setupReveal();
  autoPlayMusic();
});

function autoPlayMusic() {
  if (!audio.src) return;
  audio.volume = 0.4;
  audio.play()
    .then(() => { musicToggle.querySelector("span").textContent = "Pause music"; })
    .catch(() => { musicToggle.querySelector("span").textContent = "Tap to play"; });
}

function loadContent() {
  const gallery = document.getElementById("gallery");
  if (PHOTOS.length) {
    gallery.innerHTML = "";
    let row;
    PHOTOS.forEach((photo, index) => {
      if (index % 4 === 0) {            // new wire for every 4 photos
        row = document.createElement("div");
        row.className = "wire-row";
        gallery.append(row);
      }
      const figure = document.createElement("figure");
      figure.className = "wire-slot";
      const hang = document.createElement("div");
      hang.className = "hang";
      hang.style.setProperty("--sway", `${1.2 + (index % 3) * 0.6}deg`);
      hang.style.setProperty("--dur", `${4 + (index % 4) * 0.7}s`);
      hang.style.setProperty("--delay", `${-index * 0.8}s`);
      const peg = document.createElement("span");
      peg.className = "peg";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";
      img.onerror = () => { console.warn("Photo not found:", photo.src); figure.remove(); };
      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption;
      hang.append(peg, img, caption);
      figure.append(hang);
      row.append(figure);
    });
  }
  if (MUSIC) audio.src = MUSIC;
}

function setupReply() {
  const message = "Yes, I'd like that ❤️";
  if (REPLY_WHATSAPP) {
    yesButton.href = `https://wa.me/${REPLY_WHATSAPP}?text=${encodeURIComponent(message)}`;
    yesButton.target = "_blank";
    yesButton.rel = "noopener";
  } else {
    yesButton.href = `mailto:${REPLY_EMAIL}?subject=${encodeURIComponent("My answer ❤️")}&body=${encodeURIComponent(message)}`;
  }
}

function startHearts() {
  setInterval(() => {
    const h = document.createElement("span");
    h.className = "heart-float";
    h.textContent = "♥";
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 20 + "px";
    const dur = 7 + Math.random() * 6;
    h.style.animationDuration = dur + "s";
    document.body.append(h);
    setTimeout(() => h.remove(), dur * 1000);
  }, 900);
}

function setupReveal() {
  const items = document.querySelectorAll(".hero, .section");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  items.forEach(el => { el.classList.add("reveal"); obs.observe(el); });
}

musicToggle.addEventListener("click", async () => {
  const label = musicToggle.querySelector("span");
  if (!audio.src) { label.textContent = "No music file"; return; }
  if (audio.paused) {
    try { await audio.play(); label.textContent = "Pause music"; }
    catch (_) { label.textContent = "Tap to play"; }
  } else {
    audio.pause();
    label.textContent = "Play music";
  }
});

document.getElementById("laterButton").addEventListener("click", () => {
  document.getElementById("answerMessage").textContent = "Of course. Take all the time you need. ❤️";
});

window.addEventListener("beforeunload", () => { audio.pause(); });