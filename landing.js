"use strict";
document.getElementById("y").textContent = String(new Date().getFullYear());
const messages = [["Estamos afinando los últimos detalles.","Pronto disponible."],["Catálogo y fichas técnicas en camino.","Volvemos en breve."]];
const box = document.getElementById("msg");
const first = document.getElementById("message");
const second = document.getElementById("sub");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
let index = 0;
window.setInterval(() => {
  if (reduced.matches || document.hidden) return;
  box.classList.add("out");
  window.setTimeout(() => {
    index = (index + 1) % messages.length;
    first.textContent = messages[index][0];
    second.textContent = messages[index][1];
    box.classList.remove("out");
  }, 460);
}, 4200);
