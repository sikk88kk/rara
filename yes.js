function centerOf(el) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

function animateBouquet() {
  const me = document.getElementById("me");
  const her = document.getElementById("her");
  const bouquet = document.getElementById("bouquet");

  if (!me || !her || !bouquet) return;

  // Stop any previous animation
  if (bouquet._anim) bouquet._anim.cancel();

  const start = centerOf(me);
  const end = centerOf(her);

  // Put bouquet at start immediately
  bouquet.style.left = `${start.x}px`;
  bouquet.style.top = `${start.y}px`;
  bouquet.style.opacity = "1";

  // Create a nice arc: mid point goes upward a bit
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - 140; // arc height

  // Use Web Animations API for smoothness
  bouquet._anim = bouquet.animate(
    [
      {
        transform: "translate(-50%, -50%) scale(0.9) rotate(-12deg)",
        left: `${start.x}px`,
        top: `${start.y}px`,
        offset: 0
      },
      {
        transform: "translate(-50%, -50%) scale(1.05) rotate(10deg)",
        left: `${midX}px`,
        top: `${midY}px`,
        offset: 0.55
      },
      {
        transform: "translate(-50%, -50%) scale(0.95) rotate(0deg)",
        left: `${end.x}px`,
        top: `${end.y}px`,
        offset: 1
      }
    ],
    {
      duration: 1400,
      easing: "cubic-bezier(.22,.8,.25,1)",
      fill: "forwards"
    }
  );

  // After reaching her, do a tiny “pop” and fade
  bouquet._anim.onfinish = () => {
    bouquet.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.95) rotate(0deg)", opacity: 1 },
        { transform: "translate(-50%, -50%) scale(1.08) rotate(2deg)", opacity: 1 },
        { transform: "translate(-50%, -50%) scale(1.02) rotate(0deg)", opacity: 0 }
      ],
      { duration: 520, easing: "ease-out", fill: "forwards" }
    );
  };
}

// Run once when everything loads
window.addEventListener("load", () => {
  animateBouquet();

  // Optional: repeat every few seconds
  setInterval(animateBouquet, 2600);
});

// Keep it aligned on resize
window.addEventListener("resize", () => {
  // debounce a bit
  clearTimeout(window._resizeTimer);
  window._resizeTimer = setTimeout(animateBouquet, 120);
});
