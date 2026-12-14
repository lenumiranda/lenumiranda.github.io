'use strict';
// Páginas internas: el contenido ya viene en el HTML. Acá solo el botón de tema.
const theme=document.querySelector('#sub-theme');
function setMode(mode){document.documentElement.dataset.theme=mode;theme.setAttribute('aria-pressed',String(mode==='dark'));}
theme.addEventListener('click',()=>{const mode=document.documentElement.dataset.theme==='dark'?'light':'dark';setMode(mode);try{localStorage.setItem('em-theme-v3',mode)}catch{}});
setMode(document.documentElement.dataset.theme);
