# AI Replication Prompt: Cure Link Futuristic Medical Platform

Create a complete, high-fidelity, multi-page futuristic clinical platform called **"Cure Link"** using:

- HTML5
- Custom Vanilla CSS3
- Vanilla JavaScript
- Three.js
- GSAP + ScrollTrigger
- Leaflet.js

The platform must use a cohesive immersive medical design system called:

# “Vital Dark”

The ENTIRE WEBSITE must exist inside ONE continuous immersive 3D medical world.

IMPORTANT:
The 3D environment must cover the FULL WEBSITE across ALL pages — not only hero sections or isolated components.

Users should feel like they are navigating through a futuristic AI-powered healthcare operating system in a state of constant emergency awareness.

==================================================
1. VISUAL & DESIGN SYSTEM — “VITAL DARK”
==================================================

COLOR PALETTE:
- --primary: #00F5D4 (Electric Mint Cyan)
- --secondary: #0A84FF (Tech Blue)
- --accent: #00F5D4
- --danger: #FF375F (Surgical Emergency Red)
- --success: #30D158 (Medical Emerald)
- --bg-darker: #01050C
- --bg-dark: #030A16
- --text-main: #F3F4F6
- --text-dim: #9CA3AF
- --glass: rgba(10, 38, 71, 0.35)

UI STYLE:
- Glassmorphism
- Medical holographic UI
- Transparent neon panels
- Diagnostic dashboard aesthetics
- Clinical HUD overlays
- Pulse glow effects
- Dynamic scanlines
- Floating medical widgets
- Depth shadows
- Interactive hover scaling
- Neon borders
- Dynamic reflections

TYPOGRAPHY:
Use Google Fonts:
- Outfit (Headings)
- Inter (Body/UI)

==================================================
2. FULL-WEBSITE GLOBAL 3D HEARTBEAT ENVIRONMENT
==================================================

Establish a SINGLE persistent 3D heartbeat background scene using Three.js on #global-3d-bg.
This 3D heartbeat environment MUST:
- Cover 100% of the viewport at all times (position: fixed, z-index: -3, pointer-events: none)
- Persist and render continuously across ALL pages without resetting
- Convey a feeling of EMERGENCY — a living, beating, alert world
- Never feel static; every element must pulse, ripple, or animate

==================================================
CORE 3D HEARTBEAT SYSTEM (Three.js)
==================================================

PRIMARY CENTRAL ELEMENT — 3D PULSATING HOLOGRAPHIC HEART:

Render a mathematically constructed 3D heart model at the center of the background that:
- Spans comfortably in the viewport (scaled to look like a floating central core)
- Rotates slowly (`Y` axis) and tilts dynamically with mouse movement parallax
- Follows the camera vertically (`position.y = camera.position.y`) so it remains visible on all pages
- Pulses aggressively on every beat (instantly scaling up by 35% on QRS peaks, then decaying back to normal scale of 1.0)
- Dynamically shifts colors based on active sections (Electric Mint Cyan wireframe with Tech Blue core by default; shifting to Emergency Red when entering SOS or Blood Bank sections)

ECG HEARTBEAT RIBBONS:

Render continuous 3D ECG ribbons/lines that span the width of the viewport and travel left-to-right:
- Waveform shape: flat baseline → sharp P-wave rise → QRS spike (tall sharp peak) → S-wave dip → T-wave dome → return to baseline, repeating
- Render 3 ECG ribbon layers at different Z depths (foreground, midground, background) to create parallax
- For each layer, stack 3 lines with slight offsets and additive blending to simulate volumetric neon glow
- Color gradient along the lines shifts from --primary (#00F5D4) at the baseline to --danger (#FF375F) at QRS peaks

GRID PLANE — MEDICAL HOLOGRAPHIC FLOOR:

Render a wireframe PlaneGeometry floor grid:
- Positioned below the ECG ribbons (`Y = camera.position.y - 5.5`)
- Color: --primary (#00F5D4) at ~8% opacity
- On each beat, send a circular ripple wavefront radiating outward from the center (animate Plane Z coordinates with a sine wave pulse decaying by distance)
- Momentarily flash the grid lines brighter on the beat
- Interpolate the grid color to Emergency Red when in the SOS section

FLOATING MEDICAL PARTICLES:

Animate 1000 drift particles:
- Drift slowly upward or in gentle random paths
- On each beat event, particles near the center get a gentle outward velocity impulse (they "scatter" slightly then return to drift)
- Shift particle colors toward Emergency Red when in the Blood Bank section, and back to multi-colored tech tones elsewhere

DEPTH & ATMOSPHERE:

- Apply THREE.FogExp2 with color #01050C (--bg-darker) and density 0.04 to create depth fade
- Point light at center (#FF375F) that pulses in intensity with each heartbeat (flashing on beat and decaying back to resting state)

==================================================
HEARTBEAT BPM ENGINE
==================================================

Create a central BPM controller in JavaScript:

const HeartbeatEngine = {
  bpm: 80,           // Default resting BPM
  time: 0,
  lastBeatTime: 0,
  callbacks: [],

  init() { ... },
  setBpm(bpm) { ... },
  onBeat(callback) { ... },  // Register beat listeners
  trigger() { ... },         // Fire a beat
  update(dt) { ... }         // Accumulate delta time and trigger beats
};

Rules:
- Default BPM: 80 (normal resting — used on Home, About, Contact)
- Emergency BPM: 140 (elevated — used on SOS.html)
- Elevated BPM: 100 (used on Monitoring.html)
- CPR Guide BPM: 110 (used on CPR.html)
- Donor BPM: 72 (calm — used on BloodBank.html)

Synchronize camera transitions and BPM overrides dynamically: as the camera Y coordinate scrolls into page sections (or snaps on subpages), update the BPM Engine state.
All 3D animations (heart scaling, ring emission, ribbon speed, grid ripple, particle impulse, point light pulse) must be DRIVEN by HeartbeatEngine.onBeat().

==================================================
CSS HEARTBEAT OVERLAY LAYER
==================================================

Add a CSS layer (#heartbeat-overlay) positioned fixed above the canvas but below page content:
- Vignette: radial-gradient from transparent center to rgba(1,5,12,0.55) edges
- Flash: Briefly (150ms) flash the vignette to rgba(255,55,95,0.12) on beat, then return
- SOS page: edge color is rgba(255,55,95,0.18) constant, flashing to 0.32 on beat

==================================================
3D WORLD LOCATIONS (VERTICAL WORLD SYSTEM)
==================================================

Each page exists in a different area of the vertical tower. The background camera Y coordinate snaps per page:
- Landing Page: Y = 0 (BPM 80)
- SOS System: Y = -22 (BPM 140, intense red grid, red vignette)
- Blood Bank: Y = -48 (BPM 72, red-shifting particles)
- Health Monitoring: Y = -75 (BPM 100)
- CPR Device: Y = -105 (BPM 110, hard ECG plunger spikes)
- About Page: Y = -135 (BPM 80)
- Contact Page: Y = -160 (BPM 80)

==================================================
MODULAR LOCAL VIEWPORT CANVASES
==================================================

To prevent background clutter, render the interactive 3D product modules inside localized `<div class="three-canvas-container">` viewport containers on their respective pages:
- DNA Helix (index.html `#dna-canvas`): Spinning blue/white double helix
- Radar Globe (sos.html `#radar-canvas`): Glowing grid sphere with beacon nodes pulsing when emergency dispatches
- Red Blood Cells (bloodbank.html `#blood-canvas`): 15 squashed cells floating and spinning
- Smartwatch (monitoring.html `#watch-canvas`): Cyber cylinder body with circular loop wireframes
- CPR Plunger (cpr.html `#cpr-canvas`): Casing and steel piston compressor beating to the CPR guide rhythm
- Medical Cross (contact.html `#cross-canvas`): Glassmorphic blue cross rotating with circular signal rings

==================================================
CLEAN RESPONSIVE NAVBAR
==================================================

Create a fixed glassmorphism navbar with:
- Sticky compression effect
- Neon hover glow
- A subtle heartbeat pulse on the nav logo icon (toggle CSS `.logo-beat` scale and color on JS beat events)

MENU:
- Home
- Clinical Modules (Dropdown: SOS, Blood Bank, Monitoring, CPR)
- About
- Contact
- Language switcher (AR/EN) and Theme toggle (Dark/Light)

==================================================
BILINGUAL SYSTEM (AR/EN)
==================================================

Complete translation engine: LTR/RTL switching, translated placeholders, buttons, forms, and dashboard widgets.

==================================================
USER TYPES & AUTHENTICATION
==================================================

Support 3 profiles:
1. Emergency User: Full profile, health history, active smartwatch telemetry syncing, SOS triggers, and emergency QR card.
2. Blood Donor: Donor profile, history analytics, eligibility status, alerts, and nearby locations.
3. Blood Service User: Basic sign-up only, searches stock and contacts donors.

Implement futuristic biometric laser scanning verification animations inside auth.html, pulsed to the global BPM engine.
