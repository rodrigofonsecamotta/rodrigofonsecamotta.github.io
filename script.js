// Marca que o JavaScript está ativo (o CSS usa isso para esconder o menu no celular).
// Sem JavaScript, o menu continua sempre visível.
document.documentElement.classList.add("js");

// ===== Menu do celular: abre e fecha =====
const botaoMenu = document.querySelector(".menu-botao");
const linksMenu = document.querySelector("#menu-links");

function toggleMenu() {
  const aberto = linksMenu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
}

botaoMenu.addEventListener("click", toggleMenu);

// Fecha o menu quando a pessoa clica em um dos links
linksMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    linksMenu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});

// ===== Ano atual no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();
