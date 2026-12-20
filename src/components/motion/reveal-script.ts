/**
 * Inline <head> script, runs before first paint.
 * - Adds `.js` so scroll-reveal "before" states apply (content stays visible without JS).
 * - Puts the loader up (`.intro-pending`) on every full page load; client-side navigation never
 *   reloads the document, so it does not show again there. `.intro-full` marks the first visit
 *   of a session (the full intro); `.intro-calm` marks reduced motion (no movement, no minimum).
 *   The loader's own script (loader-script.ts) takes it from there.
 * - Failsafes: if the app never boots, reveals are dropped after 4s, and the loader always
 *   releases the page after 7s.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('js');var seen=false,calm=false;try{calm=matchMedia('(prefers-reduced-motion: reduce)').matches;seen=sessionStorage.getItem('pw-intro')==='1';}catch(e){}d.classList.add('intro-pending');if(calm)d.classList.add('intro-calm');else if(!seen)d.classList.add('intro-full');setTimeout(function(){if(!window.__pwReveal){d.classList.remove('js');}},4000);setTimeout(function(){if(d.classList.contains('intro-pending')){d.classList.remove('intro-pending');d.classList.add('intro-done');dispatchEvent(new Event('pw:intro-done'));}},7000);})();`;
