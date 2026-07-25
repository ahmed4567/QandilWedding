// js/main.js — spawns a handful of randomized jellyfish and butterflies into the
// fixed background layer, drawn as thin sepia linework (matching the botanical
// illustration style) rather than filled/glowing shapes. Pure CSS handles the
// motion (see style.css); this randomizes position/size/timing.

(function () {
  const JELLYFISH_COUNT = 13;
  const BUTTERFLY_COUNT = 11;
  const INK = "#5B3A29";

  // Line-art jellyfish: outlined bell + a few trailing tendrils, stroke only
  const jellyfishSVG = () => `
    <svg width="54" height="66" viewBox="0 0 54 66" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round">
      <path d="M27 3 C42 3 49 15 49 24 C49 33 40 38 27 38 C14 38 5 33 5 24 C5 15 12 3 27 3 Z" opacity="0.6"/>
      <path d="M12 20 C18 14 36 14 42 20" opacity="0.4"/>
      <path d="M14 38 C12 46 16 50 13 60" opacity="0.55"/>
      <path d="M22 39 C21 47 25 51 22 60" opacity="0.55"/>
      <path d="M32 39 C33 47 29 51 32 60" opacity="0.55"/>
      <path d="M40 38 C42 46 38 50 41 60" opacity="0.55"/>
    </svg>`;

  // Line-art butterfly: outlined wings with a vein or two, stroke only
  const butterflySVG = () => `
    <svg width="40" height="32" viewBox="0 0 40 32" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${INK}" stroke-width="1.1" stroke-linecap="round">
      <g class="wing-l" style="transform-origin:20px 16px;">
        <path d="M20 16 C11 2 1 4 3 15 C4 21 13 23 20 16 Z" opacity="0.65"/>
        <path d="M20 16 C14 9 7 9 4 13" opacity="0.4"/>
      </g>
      <g class="wing-r" style="transform-origin:20px 16px;">
        <path d="M20 16 C29 2 39 4 37 15 C36 21 27 23 20 16 Z" opacity="0.65"/>
        <path d="M20 16 C26 9 33 9 36 13" opacity="0.4"/>
      </g>
      <line x1="20" y1="9" x2="20" y2="24" stroke-width="1.2" opacity="0.7"/>
    </svg>`;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  const jellyfishField = document.getElementById("jellyfishField");
  const butterflyField = document.getElementById("butterflyField");

  function spawn(field, className, markup, count, scaleMin, scaleMax) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = className;
      el.style.left = rand(1, 92) + "%";
      el.style.top = rand(1, 90) + "%";
      el.style.setProperty("--dur", rand(10, 20).toFixed(1) + "s");
      el.style.setProperty("--delay", rand(0, 8).toFixed(1) + "s");
      el.style.setProperty("--driftX", rand(-10, 10).toFixed(0) + "px");
      el.style.setProperty("--driftY", rand(-24, -10).toFixed(0) + "px");
      el.style.setProperty("--flyX", rand(12, 26).toFixed(0) + "px");
      // Skew toward smaller sizes with occasional large ones, so the field
      // reads as varied depth rather than a uniform grid of same-size shapes.
      const t = Math.random();
      const scale = (
        scaleMin +
        Math.pow(t, 1.6) * (scaleMax - scaleMin)
      ).toFixed(2);
      el.style.transform = `scale(${scale})`;
      // larger creatures read as "closer" -> slightly more opaque
      el.style.opacity = (0.35 + parseFloat(scale) * 0.25).toFixed(2);
      el.innerHTML = markup;
      field.appendChild(el);
    }
  }

  if (jellyfishField)
    spawn(
      jellyfishField,
      "jellyfish",
      jellyfishSVG(),
      JELLYFISH_COUNT,
      0.35,
      2.1,
    );
  if (butterflyField)
    spawn(
      butterflyField,
      "butterfly",
      butterflySVG(),
      BUTTERFLY_COUNT,
      0.3,
      1.8,
    );
})();
