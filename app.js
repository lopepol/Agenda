'use strict';
const KEY='lopepol.agenda.route.v1';
const routes={gc:{title:'Guardia Civil',emblem:'./assets/gc.png'},pn:{title:'Policía Nacional',emblem:'./assets/pn.png'}};
const welcome=document.getElementById('welcome');
const route=document.getElementById('route');
const title=document.getElementById('route-title');
let current=null;
function storedRoute(){try{return localStorage.getItem(KEY)}catch{return null}}
function saveRoute(id){try{if(id)localStorage.setItem(KEY,id);else localStorage.removeItem(KEY)}catch{}}
function selectRoute(id,focus=true){if(!Object.hasOwn(routes,id))return;current=id;saveRoute(id);document.body.dataset.route=id;title.textContent=routes[id].title;document.getElementById('route-emblem').src=routes[id].emblem;welcome.hidden=true;route.hidden=false;if(focus)title.focus();}
function showWelcome(){const previous=current;current=null;saveRoute(null);delete document.body.dataset.route;route.hidden=true;welcome.hidden=false;if(previous)document.querySelector(`[data-route="${previous}"]`).focus();}
document.querySelectorAll('button[data-route]').forEach(button=>button.addEventListener('click',()=>selectRoute(button.dataset.route)));
document.getElementById('back').addEventListener('click',showWelcome);
const saved=storedRoute();if(saved&&Object.hasOwn(routes,saved))selectRoute(saved,false);
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn));
