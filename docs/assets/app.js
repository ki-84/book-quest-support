(function () {
  // Hero interactive iPhone screen switcher
  const heroImg = document.getElementById("hero-phone-img");
  const tabs = document.querySelectorAll(".phone-tab");
  if (heroImg && tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const src = tab.getAttribute("data-screen");
        const alt = tab.getAttribute("data-alt") || "";
        if (src) {
          heroImg.src = src;
          heroImg.alt = alt;
        }
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
      });
    });
  }

  // Lightbox screenshot viewer
  const modal = document.getElementById("shot-modal");
  const modalImg = document.getElementById("shot-modal-img");
  const modalTitle = document.getElementById("shot-modal-title");
  const modalClose = document.getElementById("shot-modal-close");

  function openModal(src, title) {
    if (!modal || !modalImg || !modalTitle) return;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-preview-screen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-preview-screen");
      const title = btn.getAttribute("data-preview-title") || "画面プレビュー";
      if (src) openModal(src, title);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
