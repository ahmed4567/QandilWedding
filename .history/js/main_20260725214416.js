// js/main.js — spawns randomized jellyfish and butterflies into the fixed
// background field, using the uploaded artwork in assets/svg/ (applied as a
// CSS mask so it tints with the theme's ink color — see .jelly-icon /
// .butterfly-icon in style.css). This script only handles randomized
// position/size/timing; the artwork and motion live in the CSS.

(function () {
  const JELLYFISH_COUNT = 13;
  const BUTTERFLY_COUNT = 11;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  const jellyfishField = document.getElementById("jellyfishField");
  const butterflyField = document.getElementById("butterflyField");

  function spawn(field, wrapperClass, iconClass, count, scaleMin, scaleMax) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = wrapperClass;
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
      const scale = scaleMin + Math.pow(t, 1.6) * (scaleMax - scaleMin);
      el.style.transform = `scale(${scale.toFixed(2)})`;
      // larger creatures read as "closer" -> slightly more opaque
      el.style.opacity = (0.35 + scale * 0.2).toFixed(2);

      const icon = document.createElement("div");
      icon.className = iconClass;
      el.appendChild(icon);

      field.appendChild(el);
    }
  }

  if (jellyfishField)
    spawn(
      jellyfishField,
      "jellyfish",
      "jelly-icon",
      JELLYFISH_COUNT,
      0.35,
      2.1,
    );
  if (butterflyField)
    spawn(
      butterflyField,
      "butterfly",
      "butterfly-icon",
      BUTTERFLY_COUNT,
      0.3,
      1.8,
    );
})();
