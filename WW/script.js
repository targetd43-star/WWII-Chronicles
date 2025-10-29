// تأثير عند التمرير (Scroll Animation)
window.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(
    ".battle, .naz-section, .gallery-grid img, .quote-box"
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
      el.style.transition = "all 0.8s ease";
    } else {
      el.style.opacity = 0;
      el.style.transform = "translateY(40px)";
    }
  });
});
// تأثير عند التمرير (Scroll Animation)
window.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(
    ".battle, .naz-section, .gallery-grid img, .quote-box"
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
      el.style.transition = "all 0.8s ease";
    } else {
      el.style.opacity = 0;
      el.style.transform = "translateY(40px)";
    }
  });
});
window.addEventListener("scroll", () => {
  document.querySelectorAll(".step-card").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("visible");
  });
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".sequence-block").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("visible");
  });
});

document.querySelectorAll('.battle-card').forEach(card => {
  card.classList.add('visible');
});


