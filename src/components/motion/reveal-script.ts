/**
 * Inline <head> script, runs before first paint.
 * - Adds `.js` so scroll-reveal "before" states apply (content stays visible without JS).
 * - Failsafe: if the app never boots, the reveal states are dropped after 4s.
 */
export const revealBootScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__pwReveal){d.classList.remove('js');}},4000);})();`;
