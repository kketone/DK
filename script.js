// 1. LIVE WEDDING COUNTDOWN
const weddingDate = new Date("February 27, 2027 12:18:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance > 0) {
    document.getElementById("days").innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
    document.getElementById("hours").innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
    document.getElementById("minutes").innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    document.getElementById("seconds").innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");
  }
}, 1000);

// 2. FLOATING BUTTERFLIES
const container = document.getElementById("particles-container");
const symbols = ["🦋", "🌸", "✨"];

for (let i = 0; i < 12; i++) {
  const el = document.createElement("div");
  el.className = "butterfly";
  el.innerText = symbols[i % symbols.length];
  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDuration = (10 + Math.random() * 10) + "s";
  el.style.animationDelay = (Math.random() * 8) + "s";
  container.appendChild(el);
}

// 3. SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

// 4. COPY HASHTAG & SHARE BUTTONS
function copyHashtag() {
  navigator.clipboard.writeText("#DikshaWedsKetan");
  alert("Copied #DikshaWedsKetan to clipboard!");
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Invitation link copied!");
}

function shareWhatsApp() {
  const text = encodeURIComponent("You are cordially invited to the wedding of Diksha & Ketan! View the invitation here: " + window.location.href);
  window.open(`https://wa.me/?text=${text}`, "_blank");
}

function nativeShare() {
  if (navigator.share) {
    navigator.share({
      title: "Diksha weds Ketan",
      text: "Join us to celebrate the wedding of Diksha & Ketan!",
      url: window.location.href
    });
  } else {
    copyLink();
  }
}

// 5. RSVP SUBMISSION (Connect to Google Sheets / Formspree)
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const status = document.getElementById("rsvp-status");
  status.innerText = "Thank you! Your RSVP has been recorded.";
  status.style.color = "#2E7D32";
  status.style.marginTop = "10px";
  status.style.fontWeight = "600";
  this.reset();
});

// 6. SCROLL PARALLAX FOR LAYERED ARTWORK & TITLES
const parallaxLayers = document.querySelectorAll(".parallax-layer");

function updateParallax() {
  parallaxLayers.forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed) || 0.15;
    const rect = layer.getBoundingClientRect();
    const elementCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
    const offset = Math.max(-45, Math.min(45, -elementCenter * speed));

    layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
}

window.addEventListener("scroll", updateParallax, { passive: true });
window.addEventListener("load", updateParallax);