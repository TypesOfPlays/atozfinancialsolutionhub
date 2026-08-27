import RevealObserver from "./RevealObserver";

/**
 * Runs before first paint, above everything else in the body.
 *
 * `data-motion="on"` arms the reveal system. Without it — no JavaScript, or a
 * visitor who asked for reduced motion — every animated element stays
 * permanently visible and the page reads perfectly as a static document.
 *
 * `data-boot="skip"` suppresses the opening sequence for reduced-motion
 * visitors, before it can flash. Everyone else sees it on every load.
 */
const GATE = `(function(){var h=document.documentElement;var reduce=false;
try{reduce=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
if(!reduce){h.setAttribute("data-motion","on")}
if(reduce){h.setAttribute("data-boot","skip")}})();`;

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
