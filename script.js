"use strict";
const root=document.documentElement, themeBtn=document.getElementById('themeToggle');
const media=window.matchMedia('(prefers-color-scheme: dark)');
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
function applyTheme(dark){root.dataset.theme=dark?'dark':'light';themeBtn.textContent=dark?'☀️':'🌙';themeBtn.setAttribute('aria-label',dark?'تفعيل الوضع الفاتح':'تفعيل الوضع الداكن');themeBtn.setAttribute('aria-pressed',String(dark));try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}}
applyTheme(saved==='dark'||(saved!=='light'&&media.matches));themeBtn.addEventListener('click',()=>applyTheme(root.dataset.theme!=='dark'));
const links=[...document.querySelectorAll('.nav-links a[href^="#"]')];
function updateNav(){let active=null;for(const a of links){const section=document.querySelector(a.hash);if(section&&section.getBoundingClientRect().top<=145&&(!active||section.getBoundingClientRect().top>active.getBoundingClientRect().top))active=section;}for(const a of links){const on=active&&a.hash==='#'+active.id;a.classList.toggle('active',!!on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
const frame=document.getElementById('gameFrame');let observer;
function fitGame(){try{const doc=frame.contentDocument;const main=doc.querySelector('main');if(!main)return;const resize=()=>{const h=Math.ceil(main.getBoundingClientRect().height)+4;frame.style.height=h+'px'};if(observer)observer.disconnect();if('ResizeObserver'in window){observer=new ResizeObserver(resize);observer.observe(main)}resize()}catch(e){/* fixed minimum height remains usable */}}
frame.addEventListener('load',fitGame);if(frame.contentDocument?.readyState==='complete')fitGame();
