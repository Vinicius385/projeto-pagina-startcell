// ── NAV: adiciona sombra ao rolar a página ──
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 30);
});

// ── MENU HAMBÚRGUER: abre/fecha no mobile ──
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// Fecha o menu ao clicar em qualquer link
document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// ── SCROLL REVEAL: anima os elementos ao entrar na tela ──
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Descobre a posição do elemento entre os irmãos com .reveal
        const siblings = [
          ...entry.target.parentElement.querySelectorAll(".reveal"),
        ];
        const idx = siblings.indexOf(entry.target);

        // Aplica um delay escalonado para criar efeito em cascata
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, idx * 80);

        // Para de observar depois que o elemento aparecer
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

reveals.forEach((el) => observer.observe(el));
