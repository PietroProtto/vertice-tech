const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#nav");
const navLinks = document.querySelectorAll("#nav a");

const updateHeader = () => {
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
};

window.addEventListener("scroll", updateHeader);
updateHeader();

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.classList.toggle("active", isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (nav) {
      nav.classList.remove("open");
    }
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.classList.remove("active");
    }
  });
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Contato pelo site - ${service}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\nTelefone: ${phone || "Não informado"}\nInteresse: ${service}\n\nMensagem:\n${message}`
    );
    const status = document.querySelector("#form-status");
    if (status) {
      status.textContent = "Abrindo seu aplicativo de e-mail...";
    }
    window.location.href = `mailto:contato@verticetech.com?subject=${subject}&body=${body}`;
  });
}