
// Configure o WhatsApp comercial.
// Formato internacional, somente números.
// Exemplo: 5548999999999
const WHATSAPP_NUMBER = "5548988447566";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Menu mobile
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );
});

// Fecha o menu após clicar em um link
nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Seleciona automaticamente o serviço escolhido
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#need");

    if (select) {
      select.value = link.dataset.service;
    }
  });
});

// Formulário de contato
document.querySelector("#contact-form")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!WHATSAPP_NUMBER) {
    alert(
      "Configure o número do WhatsApp em assets/js/main.js para ativar o envio."
    );
    return;
  }

  const form = new FormData(event.currentTarget);

  const name = form.get("name");
  const need = form.get("need");
  const message = form.get("message");

  const text =
    `Olá! Meu nome é ${name}. ` +
    `Preciso de ajuda com: ${need}.` +
    (message ? `\n\nDetalhes: ${message}` : "");

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});

// Ano automático no rodapé
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
