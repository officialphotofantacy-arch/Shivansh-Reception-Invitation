const card = document.getElementById("inviteCard");
const tiltBox = document.getElementById("tiltBox");
const flipButtons = ["flipBtn", "frontFlipBtn", "backFlipBtn"];
const compactViewportMq = window.matchMedia("(max-width: 1199px)");

const toggleFlip = () => card.classList.toggle("is-flipped");
flipButtons.forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener("click", toggleFlip);
});

/*
document.getElementById("rsvpJumpBtn").addEventListener("click", () => {
  card.classList.add("is-flipped");
  document.querySelector('input[name="guestName"]').focus();
});
*/

// Subtle trading-card 3D tilt on compact viewports with mouse pointers only
tiltBox.addEventListener("pointermove", (e) => {
  if (
    !compactViewportMq.matches ||
    e.pointerType !== "mouse" ||
    card.classList.contains("is-flipped")
  ) {
    return;
  }
  const rect = tiltBox.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  tiltBox.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
});

tiltBox.addEventListener("pointerleave", () => {
  tiltBox.style.transform = "rotateY(0deg) rotateX(0deg)";
});

compactViewportMq.addEventListener("change", (e) => {
  if (!e.matches) {
    tiltBox.style.transform = "none";
    card.classList.remove("is-flipped");
  }
});

// Countdown timer
const weddingDate = new Date("2027-02-13T18:00:00+05:30").getTime();
const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

function updateCountdown() {
  const diff = weddingDate - Date.now();
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = pad(d);
  document.getElementById("hours").textContent = pad(h);
  document.getElementById("minutes").textContent = pad(m);
  document.getElementById("seconds").textContent = pad(s);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Share link
document.getElementById("shareBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    alert("Invitation link copied!");
  } catch {
    alert("Copy this page URL to share the invitation.");
  }
});

/*
// Local RSVP confirmation (connect to Formspree/Apps Script/API for persistence)
document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const name = data.get("guestName");
  const status = data.get("attendance");
  document.getElementById("rsvpStatus").textContent = `Thank you, ${name} — ${status} recorded.`;
  e.currentTarget.reset();
});
*/