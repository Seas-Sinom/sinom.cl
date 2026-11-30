"use strict";
document.getElementById("y").textContent=String(new Date().getFullYear());
const dictionary={es:{title:"En construcción.",label:"Sitio en construcción",messages:[["Estamos afinando los últimos detalles.","Pronto disponible."],["Catálogo y fichas técnicas en camino.","Volvemos en breve."]]},en:{title:"Under construction.",label:"Website under construction",messages:[["We are fine-tuning the final details.","Coming soon."],["Product catalogue and technical datasheets are on the way.","We'll be back shortly."]]}};
const box=document.getElementById("msg"),first=document.getElementById("message"),second=document.getElementById("sub"),reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
let lang="es",index=0;
function render(){const d=dictionary[lang];document.documentElement.lang=lang;document.title="SINOM | "+d.title;document.querySelector("main").setAttribute("aria-label",d.label);document.getElementById("heading").textContent=d.title;first.textContent=d.messages[index][0];second.textContent=d.messages[index][1];for(const id of ["es","en"])document.getElementById(id).setAttribute("aria-pressed",String(id===lang));}
for(const id of ["es","en"])document.getElementById(id).addEventListener("click",()=>{lang=id;box.classList.remove("out");render();});
render();
window.setInterval(()=>{if(reduced.matches||document.hidden)return;box.classList.add("out");window.setTimeout(()=>{index=(index+1)%2;render();box.classList.remove("out");},460);},4200);
