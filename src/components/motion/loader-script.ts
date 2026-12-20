/**
 * Inline script inside the loader markup (preloader.tsx). It runs as soon as the browser parses
 * it, long before React hydrates, and drives `--p` on the loader from 0 to 100.
 *
 * It runs only on the first visit of a browser session (the head script decides). Progress is
 * real: the count creeps toward 92 while it waits, and reaches 100 only once the fonts are in,
 * the document is parsed and, on pages with the 3D hero, the hero has drawn its first frame
 * (`pw:hero-ready`), so the hero is revealed whole. It runs at least 1.6s and is capped at 4s:
 * past that the page is revealed regardless, so a slow network never holds it hostage. Under
 * reduced motion it has no minimum, does not wait for the hero and leaves without the tiles falling.
 *
 * Then it sets `data-phase=exit` on the loader (tiles fall away), swaps `intro-pending` for
 * `intro-done` on <html> and fires `pw:intro-done` (see intro.ts), and hides the loader once the
 * tiles are gone. The exit state stays on the loader element: a class on <html> would restyle
 * the whole document each time it changed.
 */
export const loaderScript = `(function(){
var s=document.currentScript,el=s&&s.parentElement,d=document.documentElement;
if(!el||!d.classList.contains('intro-pending'))return;
var calm=d.classList.contains('intro-calm');
var MIN=calm?0:1600,CAP=4000,t0=performance.now(),last=t0,shown=0,painted=-1;
var fonts=!document.fonts,dom=false,hero=calm||!!window.__pwHeroReady;
if(document.fonts)document.fonts.ready.then(function(){fonts=true;},function(){fonts=true;});
addEventListener('pw:hero-ready',function(){hero=true;});
function parsed(){dom=true;if(!document.querySelector('.hero-scene'))hero=true;}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',parsed);else parsed();
function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;}
function frame(now){
if(!d.classList.contains('intro-pending'))return;
var t=now-t0,dt=Math.min(64,now-last);last=now;
var ready=(fonts&&dom&&hero)||t>=CAP;
var target=Math.min(MIN?100*ease(Math.min(1,t/MIN)):100,ready?100:92*(1-Math.exp(-t/1400)));
shown+=(target-shown)*(1-Math.exp(-dt/(ready?70:120)));
if(ready&&target>=100&&shown>99.5)shown=100;
var n=Math.floor(shown);if(n!==painted){painted=n;el.style.setProperty('--p',String(n));}
if(shown>=100){setTimeout(exit,calm?0:220);return;}
requestAnimationFrame(frame);
}
function exit(){
try{sessionStorage.setItem('pw-intro','1');}catch(e){}
el.dataset.phase=calm?'gone':'exit';
setTimeout(function(){d.classList.remove('intro-pending');d.classList.add('intro-done');dispatchEvent(new Event('pw:intro-done'));},calm?0:260);
if(!calm)setTimeout(function(){el.dataset.phase='gone';},1500);
}
requestAnimationFrame(frame);
})();`;
