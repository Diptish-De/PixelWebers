/**
 * Inline <head> script, runs before first paint.
 * - Adds `.js` so scroll-reveal "before" states apply (content stays visible without JS).
 * - Decides whether the intro plays: once per session, never with reduced motion.
 *   `.intro-pending` shows the preloader and pauses hero entrances; `.intro-done` releases them.
 * - Failsafes: if the app never boots, reveals are dropped after 4s and the intro after 7s.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('js');var s=true;try{s=sessionStorage.getItem('pw-intro')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}d.classList.add(s?'intro-done':'intro-pending');setTimeout(function(){if(!window.__pwReveal){d.classList.remove('js');}},4000);setTimeout(function(){if(d.classList.contains('intro-pending')){d.classList.remove('intro-pending');d.classList.add('intro-done');}},7000);})();`;
