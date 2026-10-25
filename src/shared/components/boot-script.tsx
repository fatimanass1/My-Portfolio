/**
 * Runs before the first paint (no flash of the wrong theme).
 * - applies the saved theme
 * - skips the splash intro for returning visitors in the same tab / reduced motion
 */
const script = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("fn-theme");if(t==="light"||t==="dark")d.dataset.theme=t;if(sessionStorage.getItem("fn-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip"}catch(e){}})()`;

export function BootScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
