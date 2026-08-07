(function () {
  const modal = document.querySelector(".rsvp-modal");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");

  document
    .querySelectorAll("[data-rsvp-open]")
    .forEach((button) =>
      button.addEventListener("click", () => modal.showModal()),
    );
  document
    .querySelector("[data-rsvp-close]")
    .addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
  document.querySelector("#rsvp-form").addEventListener("submit", (event) => {
    event.preventDefault();
    event.currentTarget.hidden = true;
    modal.querySelector(".form-success").hidden = false;
  });
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }),
  );

  const ambientLayer = document.querySelector(".ambient-creatures");
  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  const tints = ["#7d96e8", "#a9b8f4", "#e8b7c8", "#f3d3dd"];
  const random = (min, max) => min + Math.random() * (max - min);
  const jellyfish =
    '<svg viewBox="0 0 100 120" fill="none" aria-hidden="true"><path d="M19 56c0-23 14-39 31-39s31 16 31 39c0 6-2 11-4 16H23c-2-5-4-10-4-16Z" fill="currentColor" fill-opacity=".24" stroke="currentColor" stroke-width="2"/><path d="M26 59c13-10 35-10 48 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M32 72c-5 11 5 13 0 24M43 72c5 9-4 16 2 28M55 72c-4 10 5 14 0 25M67 72c5 10-4 14 1 23" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const butterfly =
    '<svg viewBox="0 0 100 88" fill="none" aria-hidden="true"><path d="M48 43C37 8 11 10 13 32c1 15 17 21 35 14Z" fill="currentColor" fill-opacity=".32" stroke="currentColor" stroke-width="1.8"/><path d="M52 43c11-35 37-33 35-11-1 15-17 21-35 14Z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8"/><path d="M49 40c-4 12-1 23 1 30M51 40c4 12 1 23-1 30" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M48 40c-5-9-10-11-14-12M52 40c5-9 10-11 14-12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  function clearAmbient() {
    ambientLayer.replaceChildren();
  }

  function createCreature(type) {
    const creature = document.createElement("span");
    // A 300% increase means four times the original base size.
    const size = type === "jellyfish" ? random(46, 74) * 4 : random(26, 44) * 4;
    creature.className = `ambient-creature ambient-creature--${type}`;
    creature.innerHTML = type === "jellyfish" ? jellyfish : butterfly;
    creature.style.left = `${random(4, 90)}vw`;
    creature.style.top = `${random(14, 76)}vh`;
    creature.style.setProperty("--size", `${size}px`);
    creature.style.setProperty(
      "--tint",
      tints[Math.floor(Math.random() * tints.length)],
    );
    const scale = random(0.72, 1.22);
    const rotation = random(-18, 18);
    creature.style.setProperty("--scale", scale.toFixed(2));
    creature.style.setProperty("--end-scale", (scale * 0.92).toFixed(2));
    creature.style.setProperty("--opacity", random(0.42, 0.68).toFixed(2));
    creature.style.setProperty("--rotation", `${rotation.toFixed(0)}deg`);
    creature.style.setProperty(
      "--end-rotation",
      `${(rotation + random(-18, 22)).toFixed(0)}deg`,
    );
    creature.style.setProperty(
      "--drift-x",
      `${random(-105, 105).toFixed(0)}px`,
    );
    creature.style.setProperty("--drift-y", `${random(-68, 68).toFixed(0)}px`);
    creature.style.setProperty("--delay", `${random(0, 240).toFixed(0)}ms`);
    creature.style.setProperty(
      "--duration",
      `${random(2800, 4400).toFixed(0)}ms`,
    );
    ambientLayer.append(creature);
  }

  function releaseCreatures() {
    if (motionPreference.matches) return;
    const jellyfishCount = Math.random() > 0.52 ? 20 : 10;
    const butterflyCount = Math.random() > 0.42 ? 5 : 3;
    const transitionCount = jellyfishCount + butterflyCount;
    while (ambientLayer.childElementCount + transitionCount > 8)
      ambientLayer.firstElementChild.remove();
    for (let i = 0; i < jellyfishCount; i += 1) createCreature("jellyfish");
    for (let i = 0; i < butterflyCount; i += 1) createCreature("butterfly");
  }

  let activeSection;
  const sections = document.querySelectorAll("main > section");
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible && visible.target !== activeSection) {
        activeSection = visible.target;
        releaseCreatures();
      }
    },
    { rootMargin: "-38% 0px -42% 0px", threshold: [0, 0.08, 0.2] },
  );
  sections.forEach((section) => observer.observe(section));
  motionPreference.addEventListener("change", (event) => {
    if (event.matches) clearAmbient();
  });
})();
