(function () {
  "use strict";

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const greetingEl = document.getElementById("dynamic-greeting");
  if (greetingEl) {
    const hour = new Date().getHours();
    const period = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
    greetingEl.textContent = `${period} • Welcome to My Digital E-Resume`;
  }

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-container a").forEach((link) => {
    const hrefFile = (link.getAttribute("href") || "").toLowerCase();
    if (hrefFile === currentFile) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  const flipCards = document.querySelectorAll(".flip-card, .work-flip-card");
  const clickBtn = document.getElementById("btn-click-mode");
  const hoverBtn = document.getElementById("btn-hover-mode");
  const flipAllBtn = document.getElementById("btn-reset-flip");
  const statusEl = document.getElementById("flip-status");
  let allFlipped = false;

  if (flipCards.length > 0) {
    flipCards.forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        if (!document.body.classList.contains("hover-flip")) {
          card.classList.toggle("is-flipped");
        }
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("is-flipped");
        }
      });
    });

    if (clickBtn && hoverBtn && statusEl) {
      clickBtn.addEventListener("click", () => {
        document.body.classList.remove("hover-flip");
        clickBtn.classList.add("is-active");
        hoverBtn.classList.remove("is-active");
        statusEl.textContent = "3D Flip Cards: Click any card to flip";
      });

      hoverBtn.addEventListener("click", () => {
        document.body.classList.add("hover-flip");
        hoverBtn.classList.add("is-active");
        clickBtn.classList.remove("is-active");
        flipCards.forEach((c) => c.classList.remove("is-flipped"));
        allFlipped = false;
        statusEl.textContent = "3D Flip Cards: Hover over any card to flip";
      });
    }

    if (flipAllBtn) {
      flipAllBtn.addEventListener("click", () => {
        allFlipped = !allFlipped;
        flipCards.forEach((c) => c.classList.toggle("is-flipped", allFlipped));
        flipAllBtn.textContent = allFlipped ? "Unflip All" : "Reset All";
      });
    }
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("sender-name")?.value || "").trim();
      const emailVal = (document.getElementById("sender-email")?.value || "").trim();
      const msgVal = (document.getElementById("sender-msg")?.value || "").trim();

      if (!nameVal || !emailVal || !msgVal) {
        alert("Please fill in all fields before submitting your message.");
        return;
      }

      alert(`Thank you, ${nameVal}! Your message has been recorded.`);
      contactForm.reset();
    });
  }
})();