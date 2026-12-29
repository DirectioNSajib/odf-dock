(() => {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-cap");
  const closeBtn = document.getElementById("lightbox-close");
  let lastTrigger = null;

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      imgEl.src = btn.getAttribute("data-lightbox-src");
      imgEl.alt = btn.getAttribute("data-lightbox-alt") || "";
      capEl.textContent = btn.getAttribute("data-lightbox-cap") || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) close();
  });
})();
