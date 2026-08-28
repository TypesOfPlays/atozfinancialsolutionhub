import RevealObserver from "./RevealObserver";

/**
 * Runs before first paint, above everything else in the body.
 *
 * `data-motion="on"` arms the reveal system. Without it — no JavaScript, or a
 * visitor who asked for reduced motion — every animated element stays
 * permanently visible and the page reads perfectly as a static document.
 *
 * `data-boot="skip"` suppresses the opening sequence for reduced-motion
 * visitors, and for navigation between pages of the site — otherwise it would
 * replay on every click, since links are real document navigations. It still
 * plays on a genuine refresh, which is what the client asked for.
 */
const GATE = `(function(){var h=document.documentElement;var reduce=false;
try{reduce=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
if(!reduce){h.setAttribute("data-motion","on")}
var internal=false;
try{internal=sessionStorage.getItem("sm-internal-nav")==="1";if(internal){sessionStorage.removeItem("sm-internal-nav")}}catch(e){}
if(reduce||internal){h.setAttribute("data-boot","skip")}})();`;

export default function MotionGate() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      {/* With scripting off the opening sequence could never lift itself. */}
      <noscript>
        <style>{`[data-boot-screen]{display:none !important}`}</style>
      </noscript>
      <RevealObserver />
    </>
  );
}
