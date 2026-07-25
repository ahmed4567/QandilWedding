// js/main.js — spawns a handful of randomized jellyfish and butterflies into the
// fixed background layer. Pure CSS handles the actual motion (see style.css);
// this just randomizes position/size/timing so the field doesn't look synced.

(function () {
  const JELLYFISH_COUNT = 7;
  const BUTTERFLY_COUNT = 6;

  const jellyfishSVG = (color) => `
    <svg width="48" height="60" viewBox="0 0 48 60" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 2 C40 2 46 16 46 24 C46 34 38 38 24 38 C10 38 2 34 2 24 C2 16 8 2 24 2 Z"
            fill="${color}" opacity="0.55"/>
      <g stroke="${color}" stroke-width="1.5" stroke-linecap="round" opacity="0.5">
        <path d="M12 36 C10 44 14 50 11 58"/>
        <path d="M20 38 C19 46 23 50 20 58"/>
        <path d="M28 38 C29 46 25 50 28 58"/>
        <path d="M36 36 C38 44 34 50 37 58"/>
      </g>
    </svg>`;

  const butterflySVG = (color) => `
    <svg width="36" height="30" viewBox="0 0 36 30" xmlns="http://www.w3.org/2000/svg">
      <g class="wing-l" style="transform-origin:18px 15px;">
        <path d="M18 15 C10 2 0 4 2 14 C3 20 12 22 18 15 Z" fill="${color}" opacity="0.8"/>
      </g>
      <g class="wing-r" style="transform-origin:18px 15px;">
        <path d="M18 15 C26 2 36 4 34 14 C33 20 24 22 18 15 Z" fill="${color}" opacity="0.8"/>
      </g>
      <line x1="18" y1="9" x2="18" y2="22" stroke="${color}" stroke-width="1.5"/>
    </svg>`;

  const jellyColors = ["#8ED9CC", "#F5E9DA", "#D4AF6A"];
  const butterflyColors = ["#F5E9DA", "#E8927C", "#D4AF6A"];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function spawn(field, markup, count) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = field === jellyfishField ? "jellyfish" : "butterfly";
      el.style.left = rand(2, 90) + "%";
      el.style.top = rand(2, 85) + "%";
      el.style.setProperty("--dur", rand(8, 16).toFixed(1) + "s");
      el.style.setProperty("--delay", rand(0, 6).toFixed(1) + "s");
      el.style.setProperty("--driftX", rand(-20, 20).toFixed(0) + "px");
      el.style.setProperty("--driftY", rand(-50, -20).toFixed(0) + "px");
      el.style.setProperty("--flyX", rand(20, 50).toFixed(0) + "px");
      const scale = rand(0.6, 1.3).toFixed(2);
      el.style.transform = `scale(${scale})`;
      el.innerHTML = markup;
      field.appendChild(el);
    }
  }

  const jellyfishField = document.getElementById("jellyfishField");
  const butterflyField = document.getElementById("butterflyField");

  if (jellyfishField) {
    for (let i = 0; i < JELLYFISH_COUNT; i++) {
      const color = jellyColors[i % jellyColors.length];
      spawn(jellyfishField, jellyfishSVG(color), 1);
    }
  }

  if (butterflyField) {
    for (let i = 0; i < BUTTERFLY_COUNT; i++) {
      const color = butterflyColors[i % butterflyColors.length];
      spawn(butterflyField, butterflySVG(color), 1);
    }
  }
})();
