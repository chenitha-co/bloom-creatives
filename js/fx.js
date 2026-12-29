/* BLOOM CREATIVES — visual effects layer.
   Everything here is progressive enhancement: the site works without it.
   - header state + scroll progress
   - hero: dependency-free WebGL "liquid chrome" sculpture (palette switcher, pointer reactive)
   - hero poster parallax, magnetic buttons, drag-scroll work track, soft cursor
*/
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------- header + progress ---------- */
  const header = document.querySelector(".site-header");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (header) header.classList.toggle("scrolled", scrollY > 30);
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- drag-to-scroll work track ---------- */
  const track = document.querySelector(".wp-track");
  if (track) {
    let down = false, startX = 0, startLeft = 0, moved = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") return;
      down = true; moved = 0; startX = e.clientX; startLeft = track.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) track.classList.add("is-dragging");
      track.scrollLeft = startLeft - dx;
    });
    addEventListener("pointerup", () => {
      down = false;
      setTimeout(() => track.classList.remove("is-dragging"), 0);
    });
  }

})();
