// Smooth scroll
document.getElementById("scrollBtn").addEventListener("click", () => {
  document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
});

// Letter modal
const modal = document.getElementById("letterModal");
const openBtn = document.getElementById("openLetterBtn");
const closeBtn = document.getElementById("closeLetterBtn");

openBtn.addEventListener("click", () => modal.classList.add("show"));
closeBtn.addEventListener("click", () => modal.classList.remove("show"));

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

// Toast system
const toast = document.getElementById("toast");
let toastTimer = null;

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Photo messages
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const msg = card.getAttribute("data-message");
    showToast(msg);
  });
});

// Promise reveal (REAL hidden -> reveal)
document.querySelectorAll(".promise").forEach((btn) => {
  const hiddenText = btn.getAttribute("data-hidden");
  btn.setAttribute("data-revealed", "false");

  btn.addEventListener("click", () => {
    const isRevealed = btn.getAttribute("data-revealed") === "true";

    if (!isRevealed) {
      btn.textContent = hiddenText;
      btn.classList.add("revealed");
      btn.setAttribute("data-revealed", "true");
      showToast("Revealed 💙");
    } else {
      btn.textContent = "Tap to reveal ✨";
      btn.classList.remove("revealed");
      btn.setAttribute("data-revealed", "false");
      showToast("Hidden again 💫");
    }
  });
});


// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Portrait photo messages
document.querySelectorAll(".portrait-card").forEach(card => {
  card.addEventListener("click", () => {
    const msg = card.getAttribute("data-message");
    showToast(msg);
  });
});


// Monthsary Counter (Accurate since July 14, 2025)
function getMonthDiff(start, end) {
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  // If the current day is before the start day (14),
  // the full month hasn't completed yet.
  if (end.getDate() < start.getDate()) {
    months--;
  }

  return Math.max(months, 0);
}

function updateCounter() {
  const startDate = new Date(2025, 6, 14); // July 14, 2025
  const now = new Date();

  const diffMs = now - startDate;
  const safeDiff = Math.max(diffMs, 0);

  const days = Math.floor(safeDiff / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);
  const hours = Math.floor(safeDiff / (1000 * 60 * 60));

  const months = getMonthDiff(startDate, now);

  document.getElementById("daysCount").textContent = days;
  document.getElementById("weeksCount").textContent = weeks;
  document.getElementById("hoursCount").textContent = hours;
  document.getElementById("monthsCount").textContent = months;
}

updateCounter();
setInterval(updateCounter, 1000 * 60); // update every minute

// Background Music Toggle
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let isPlaying = false;

function updateMusicUI() {
  if (isPlaying) {
    musicBtn.textContent = "⏸ Music";
    musicBtn.classList.add("playing");
  } else {
    musicBtn.textContent = "▶ Music";
    musicBtn.classList.remove("playing");
  }
}

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await bgMusic.play();
      isPlaying = true;
      showToast("Music on 🎶");
    } else {
      bgMusic.pause();
      isPlaying = false;
      showToast("Music off 🔇");
    }
    updateMusicUI();
  } catch (err) {
    // Usually happens if the browser blocks it
    showToast("Tap again to allow music 🎧");
  }
});

updateMusicUI();
