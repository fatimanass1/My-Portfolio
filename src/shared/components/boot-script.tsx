/**
 * Runs before the first paint (no flash of the wrong theme).
 * - applies the saved theme
 * - flags weak devices (<= 4 cores, <= 4 GB, or Save-Data) with <html data-lite>: the CSS then turns off the purely
 *   decorative effects, and theme / language switches swap instantly
 * - skips the splash intro for returning visitors in the same tab / reduced motion, and for visitors who land on a
 *   project page (it has no splash, and going from there to the home page should not start one)
 */
const script = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("fn-theme");if(t==="light"||t==="dark")d.dataset.theme=t;var n=navigator,c=n.connection;if(n.hardwareConcurrency<=4||n.deviceMemory<=4||(c&&c.saveData)){window.__lite=1;d.dataset.lite=""}if(/\\/work\\/./.test(location.pathname))sessionStorage.setItem("fn-intro","1");if(sessionStorage.getItem("fn-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip"}catch(e){}})()`;

export function BootScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
