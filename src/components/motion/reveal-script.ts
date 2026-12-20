/**
 * Inline <head> script, runs before first paint.
 * - Adds `.js` so scroll-reveal "before" states apply (content stays visible without JS).
 * - Puts the loader up (`.intro-pending`) on the first visit of a browser session only; reloads
 *   and later visits in the session go straight to `.intro-done`. So does a browser that cannot
 *   store the flag, rather than showing the loader every time. `.intro-calm` marks reduced
 *   motion (no movement, no minimum). The loader's own script (loader-script.ts) takes it from there.
 * - Failsafes: if the app never boots, reveals are dropped after 4s, and the loader always
 *   releases the page after 7s.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('js');var seen=true,calm=false;try{calm=matchMedia('(prefers-reduced-motion: reduce)').matches;seen=sessionStorage.getItem('pw-intro')==='1';}catch(e){}if(seen){d.classList.add('intro-done');}else{d.classList.add('intro-pending');if(calm)d.classList.add('intro-calm');}setTimeout(function(){if(!window.__pwReveal){d.classList.remove('js');}},4000);setTimeout(function(){if(d.classList.contains('intro-pending')){d.classList.remove('intro-pending');d.classList.add('intro-done');dispatchEvent(new Event('pw:intro-done'));}},7000);})();`;
