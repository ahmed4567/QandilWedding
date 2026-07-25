<!-- index.html — Wedding invitation landing page (structure + content) -->
<!-- Edit the bracketed placeholders below with real names, date, venue, and RSVP link -->
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ahmed &amp; [Partner Name] — We're Getting Married</title>
<meta name="description" content="Join us as we celebrate our wedding on September 9, 2026.">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">

<link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- Fixed ambient background: horizon gradient + drifting jellyfish (below) and butterflies (above) -->
<div class="bg-layer" aria-hidden="true">
  <div class="horizon-glow"></div>
  <div class="jellyfish-field" id="jellyfishField"></div>
  <div class="butterfly-field" id="butterflyField"></div>
</div>

<main>

  <!-- Hero -->
  <section class="hero">

    <!-- Corner ornaments: the uploaded jellyfish + butterfly artwork, tinted to match
         the theme via CSS mask (see .jelly-icon / .butterfly-icon), paired with a small
         flower cluster, mirrored/flipped into all four corners -->
    <div class="hero-corners" aria-hidden="true">
      <div class="corner-ornament corner-tl">
        <div class="corner-jelly jelly-icon"></div>
        <div class="corner-butterfly butterfly-icon"></div>
        <div class="corner-flowers">
          <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <g fill="var(--blossom)" stroke="var(--ink)" stroke-width="0.6" opacity="0.55">
          <circle cx="14" cy="30" r="7"/>
          <circle cx="6" cy="42" r="6"/>
          <circle cx="26" cy="46" r="6.5"/>
        </g>
      </svg>
        </div>
      </div>

      <div class="corner-ornament corner-tr">
        <div class="corner-jelly jelly-icon"></div>
        <div class="corner-butterfly butterfly-icon"></div>
        <div class="corner-flowers">
          <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <g fill="var(--blossom)" stroke="var(--ink)" stroke-width="0.6" opacity="0.55">
          <circle cx="14" cy="30" r="7"/>
          <circle cx="6" cy="42" r="6"/>
          <circle cx="26" cy="46" r="6.5"/>
        </g>
      </svg>
        </div>
      </div>

      <div class="corner-ornament corner-bl">
        <div class="corner-jelly jelly-icon"></div>
        <div class="corner-butterfly butterfly-icon"></div>
        <div class="corner-flowers">
          <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <g fill="var(--blossom)" stroke="var(--ink)" stroke-width="0.6" opacity="0.55">
          <circle cx="14" cy="30" r="7"/>
          <circle cx="6" cy="42" r="6"/>
          <circle cx="26" cy="46" r="6.5"/>
        </g>
      </svg>
        </div>
      </div>

      <div class="corner-ornament corner-br">
        <div class="corner-jelly jelly-icon"></div>
        <div class="corner-butterfly butterfly-icon"></div>
        <div class="corner-flowers">
          <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        <g fill="var(--blossom)" stroke="var(--ink)" stroke-width="0.6" opacity="0.55">
          <circle cx="14" cy="30" r="7"/>
          <circle cx="6" cy="42" r="6"/>
          <circle cx="26" cy="46" r="6.5"/>
        </g>
      </svg>
        </div>
      </div>
    </div>

    <p class="eyebrow">Together with our families</p>
    <h1 class="names">Ahmed <span class="amp">&amp;</span> [Partner Name]</h1>
    <p class="tagline">request the pleasure of your company</p>
    <p class="date">September 9, 2026</p>
    <a href="#details" class="scroll-cue" aria-label="Scroll to details">↓</a>
  </section>

  <!-- Our Story (optional — trim or expand) -->
  <section class="panel story" id="story">
    <h2>Our Story</h2>
    <p>
      [A few warm lines about how you met, or a favorite memory. Keep it short —
      two or three sentences read best on a phone screen.]
    </p>
  </section>

  <!-- Event Details -->
  <section class="panel details" id="details">
    <h2>The Details</h2>
    <div class="detail-grid">
      <div class="detail-card">
        <h3>Ceremony</h3>
        <p>[Time]</p>
        <p>[Venue name, address]</p>
      </div>
      <div class="detail-card">
        <h3>Reception</h3>
        <p>[Time]</p>
        <p>[Venue name, address]</p>
      </div>
    </div>
    <a href="[GOOGLE_MAPS_LINK]" class="map-link" target="_blank" rel="noopener">View on map →</a>
  </section>

  <!-- RSVP -->
  <section class="panel rsvp" id="rsvp">
    <h2>RSVP</h2>
    <p>Kindly let us know if you'll be joining us by [RSVP deadline date].</p>
    <!-- Replace href with your Google Form / Formspree endpoint / WhatsApp link -->
    <a href="[RSVP_LINK]" class="rsvp-button" target="_blank" rel="noopener">Confirm your attendance</a>
  </section>

  <!-- Gallery (optional) -->
  <!--
  <section class="panel gallery" id="gallery">
    <h2>Moments</h2>
    <div class="gallery-grid">
      <img src="assets/photo1.jpg" alt="">
      <img src="assets/photo2.jpg" alt="">
      <img src="assets/photo3.jpg" alt="">
    </div>
  </section>
  -->

  <footer class="footer">
    <p>With love, Ahmed &amp; [Partner Name]</p>
    <p class="footer-sub">We can't wait to celebrate with you</p>
  </footer>

</main>

<script src="js/main.js"></script>
</body>
</html>