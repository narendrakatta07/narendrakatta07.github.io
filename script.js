const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

const menu = document.getElementById("menu");
const nav = document.querySelector(".nav");
menu.addEventListener("click", () => {
  nav.classList.toggle("open");
  menu.textContent = nav.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll(".nav nav a").forEach(a => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
