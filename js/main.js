// Small visual details and interactions for Avi's birthday surprise.
document.addEventListener("DOMContentLoaded", () => {
  const starLayer = document.getElementById("stars");
  if (starLayer) {
    for (let i = 0; i < 75; i++) {
      const star = document.createElement("i");
      star.className = "star-dot";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = Math.random() * 4 + "s";
      star.style.animationDuration = 2 + Math.random() * 3 + "s";
      starLayer.appendChild(star);
    }
  }

  function celebrate(amount = 65) {
    const layer = document.getElementById("confetti");
    if (!layer) return;
    const colors = ["#ffd47b", "#ff91ae", "#b99aff", "#77e5d1", "#ffffff"];
    for (let i = 0; i < amount; i++) {
      const bit = document.createElement("i");
      bit.className = "confetti-piece";
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = colors[Math.floor(Math.random() * colors.length)];
      bit.style.animationDelay = Math.random() * 0.8 + "s";
      bit.style.animationDuration = 2.4 + Math.random() * 2 + "s";
      bit.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(bit);
      setTimeout(() => bit.remove(), 5200);
    }
  }

  if (document.body.dataset.page === "home") {
    setTimeout(() => celebrate(42), 700);
  }

  const gift = document.getElementById("giftButton");
  const message = document.getElementById("surpriseMessage");
  const hint = document.getElementById("tapHint");
  if (gift && message) {
    gift.addEventListener("click", () => {
      gift.classList.add("opened");
      message.classList.add("show");
      if (hint) hint.textContent = "A LITTLE LOVE, JUST FOR YOU ❤️";
      celebrate(100);
    });
  }
  const again = document.getElementById("celebrateAgain");
  if (again) again.addEventListener("click", () => celebrate(100));
});
