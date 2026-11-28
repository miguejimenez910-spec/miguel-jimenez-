const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const contactToggle = document.querySelector(".contact-toggle");
const contactOptions = document.querySelector(".contact-options");

if (contactToggle && contactOptions) {
  const closeContactOptions = () => {
    contactOptions.hidden = true;
    contactToggle.setAttribute("aria-expanded", "false");
  };

  contactToggle.addEventListener("click", () => {
    const isOpen = contactToggle.getAttribute("aria-expanded") === "true";
    contactToggle.setAttribute("aria-expanded", String(!isOpen));
    contactOptions.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".contact-menu")) {
      closeContactOptions();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeContactOptions();
      contactToggle.focus();
    }
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      if (contactOptions && contactToggle) {
        contactOptions.hidden = true;
        contactToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}
