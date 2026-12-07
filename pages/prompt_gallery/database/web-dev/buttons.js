export const buttonsData = [
  {
    id: "buttons_01",
    category: "Button",
    title: "Neon Glow Button",
    prompt: "Create a modern button component with dark theme, neon blue glow on hover, rounded corners, and smooth transition effects using Tailwind CSS.",
    html: `
<div class="flex items-center justify-center p-8 bg-gray-900 rounded-xl">
  <button class="relative px-6 py-3 font-bold text-white rounded-full group">
    <span class="absolute inset-0 w-full h-full transition duration-300 transform -translate-x-1 -translate-y-1 bg-cyan-500 ease opacity-80 group-hover:translate-x-0 group-hover:translate-y-0"></span>
    <span class="absolute inset-0 w-full h-full transition duration-300 transform translate-x-1 translate-y-1 bg-blue-700 ease opacity-80 group-hover:translate-x-0 group-hover:translate-y-0"></span>
    <span class="relative z-10 px-6 py-3 bg-gray-900 border-2 border-gray-800 rounded-full group-hover:bg-gray-800 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all duration-300">
      Hover Me
    </span>
  </button>
</div>
    `,
    css: "",
    tags: ["UI", "Button", "Neon", "Tailwind"],
    subject: "Component"
  },
  {
    id: "buttons_02",
    category: "Button",
    title: "Glassmorphism CTA",
    prompt: "Create an elegant 'Glassmorphism' style Call-to-Action (CTA) button. The design must include a semi-transparent frosted glass background (backdrop-blur), a subtle white or light border to define the edge, and clear, legible typography.\\n\\nImplementation Rules:\\n- If integrating into an existing repository, ensure the glass effect overlays seamlessly over the existing background context and adapts to the current color scheme.\\n- If standalone, include a colorful placeholder background behind the button to demonstrate the frosted effect.",
    html: `
<div class="flex items-center justify-center p-12 rounded-xl" style="background-image: radial-gradient(circle at top right, #ff7eb3, #ff758c, #ff6a5c); min-height: 200px;">
  <button class="relative px-8 py-4 text-lg font-semibold text-white transition duration-300 bg-white/10 border border-white/30 rounded-2xl shadow-lg backdrop-blur-md hover:bg-white/20 hover:shadow-xl hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50">
    Get Started
  </button>
</div>
    `,
    css: "",
    tags: ["Button", "Glassmorphism", "CTA", "Tailwind"],
    subject: "Component"
  },
  {
    id: "buttons_03",
    category: "Button",
    title: "Glassmorphism CTA",
    prompt: "Create a stunning, premium-quality modern button using HTML, CSS, and JavaScript. Design Style: Futuristic Glassmorphism with a premium Purple-Blue Gradient. Visual Requirements: Beautiful purple, indigo, and blue gradient background Smooth rounded corners with a sophisticated appearance.- Subtle glass-like border with transparency. Soft glowing shadow around the button.Modern typography with medium-to-bold font weight.Include a stylish sparkle icon on the left and an animated arrow icon on the right.Animations & Interactions: Smooth hover animation with a slight upward movement and scale effect.Glowing shadow intensifies on hover. Arrow smoothly moves diagonally upward on hover. Add a subtle light-shimmer effect across the button. On click, create a realistic press-down animation.Smooth transitions without lag or excessive animation. Technical Requirements: Use pure HTML, CSS, and vanilla JavaScript.  Write clean, organized, reusable code.  Make the button fully responsive for mobile and desktop.  Ensure accessibility with proper focus and keyboard interaction. Use CSS variables for easy customization. Avoid external libraries and frameworks. Background: Dark premium background (#0c0c16). Button Text: (Get Started) Final Goal: Create a visually impressive, elegant, futuristic button that looks like a premium SaaS website component, with polished animations and professional UI quality.",
    html: `

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Modern Button</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0c0c16;
  font-family: Arial, sans-serif;
}

.modern-btn {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 17px 32px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 14px;
  background: linear-gradient(
    135deg,
    #8b5cf6,
    #6366f1,
    #3b82f6
  );
  color: white;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(99,102,241,0.35);
  transition: all 0.35s ease;
}

.modern-btn:hover {
  transform: translateY(-5px) scale(1.04);
  box-shadow: 0 15px 40px rgba(99,102,241,0.55);
}

.modern-btn:active {
  transform: scale(0.96);
}

.modern-btn .arrow {
  font-size: 20px;
  transition: transform 0.3s ease;
}

.modern-btn:hover .arrow {
  transform: translate(4px, -4px);
}

.modern-btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(255,255,255,0.35),
    transparent
  );
  transition: left 0.6s ease;
}

.modern-btn:hover::before {
  left: 140%;
}

</style>
</head>

<body>

<button class="modern-btn" onclick="buttonClick()">
  <span>✦</span>
  <span>Get Started</span>
  <span class="arrow">↗</span>
</button>

<script>
function buttonClick() {
  alert("Button Clicked!");
}
</script>

</body>
</html>

    `,
    css: "",
    tags: ["Button", "Glassmorphism", "CTA", "Tailwind"],
    subject: "Component"
  },
  {
    id: "buttons_04",
    category: "Button",
    title: "Glassmorphism CTA",
    prompt: "Create a stunning, premium-quality modern button using HTML, CSS, and JavaScript. Design Style: Futuristic Glassmorphism with a premium Purple-Blue Gradient. Visual Requirements: Beautiful purple, indigo, and blue gradient background Smooth rounded corners with a sophisticated appearance.- Subtle glass-like border with transparency. Soft glowing shadow around the button.Modern typography with medium-to-bold font weight.Include a stylish sparkle icon on the left and an animated arrow icon on the right.Animations & Interactions: Smooth hover animation with a slight upward movement and scale effect.Glowing shadow intensifies on hover. Arrow smoothly moves diagonally upward on hover. Add a subtle light-shimmer effect across the button. On click, create a realistic press-down animation.Smooth transitions without lag or excessive animation. Technical Requirements: Use pure HTML, CSS, and vanilla JavaScript.  Write clean, organized, reusable code.  Make the button fully responsive for mobile and desktop.  Ensure accessibility with proper focus and keyboard interaction. Use CSS variables for easy customization. Avoid external libraries and frameworks. Background: Dark premium background (#0c0c16). Button Text: (Get Started) Final Goal: Create a visually impressive, elegant, futuristic button that looks like a premium SaaS website component, with polished animations and professional UI quality.",
    html: `


<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Futuristic Hero Section</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg: #080B16;
  --primary: #8257F7;
  --secondary: #4D75F5;
  --text: #FFFFFF;
  --muted: #A5A8BC;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: Inter, Arial, sans-serif;
  overflow-x: hidden;
}

/* HERO */

.hero {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  padding: 0 8%;
  isolation: isolate;
}

/* BACKGROUND EFFECTS */

.orb {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.25;
  z-index: -1;
  pointer-events: none;
  animation: float 8s ease-in-out infinite;
}

.orb-one {
  background: #7045EF;
  top: 5%;
  left: -12%;
}

.orb-two {
  background: #2365E9;
  bottom: -20%;
  right: -10%;
  animation-delay: -4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-40px); }
}

/* NAVBAR */

.navbar {
  height: 85px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 1px;
}

.logo-icon {
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: linear-gradient(135deg,#9667FF,#4C6FF5);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 35px;
}

.nav-links a {
  color: #B6B8C9;
  text-decoration: none;
  font-size: 14px;
  transition: .3s;
}

.nav-links a:hover {
  color: white;
}

.nav-btn {
  padding: 12px 20px;
  border-radius: 10px;
  background: #7655F7;
  color: white !important;
}

/* MAIN CONTENT */

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 55px;
  min-height: calc(100vh - 85px);
  padding: 65px 0;
}

.hero-text {
  animation: appear 1s ease both;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* BADGE */

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  border-radius: 30px;
  background: rgba(130,87,247,0.12);
  border: 1px solid rgba(167,139,250,0.25);
  color: #C6B3FF;
  font-size: 11px;
  letter-spacing: 1.2px;
  font-weight: 700;
  margin-bottom: 27px;
}

/* HEADING */

.hero h1 {
  font-size: clamp(45px, 5.5vw, 76px);
  line-height: 1.08;
  letter-spacing: -3px;
  font-weight: 800;
  margin-bottom: 25px;
}

.gradient-text {
  background: linear-gradient(
    100deg,
    #B69AFF,
    #7B9BFF,
    #64D7F5
  );
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.description {
  max-width: 490px;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.8;
  margin-bottom: 35px;
}

/* BUTTONS */

.actions {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 23px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: .3s ease;
}

.btn-primary {
  color: white;
  background: linear-gradient(135deg,#925FFF,#536BF2);
  box-shadow: 0 8px 30px rgba(112,80,245,.25);
}

.btn-primary:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 35px rgba(112,80,245,.5);
}

.btn-secondary {
  color: white;
  border: 1px solid rgba(255,255,255,.18);
  background: rgba(255,255,255,.04);
}

.btn-secondary:hover {
  background: rgba(255,255,255,.1);
  transform: translateY(-4px);
}

/* FLOATING INTERFACE */

.visual {
  position: relative;
  animation: appear 1.2s .2s ease both;
}

.interface {
  padding: 22px;
  border: 1px solid rgba(255,255,255,.14);
  border-radius: 23px;
  background: linear-gradient(
    145deg,
    rgba(35,37,66,.85),
    rgba(15,18,34,.9)
  );
  backdrop-filter: blur(20px);
  box-shadow: 0 30px 90px rgba(0,0,0,.4);
  transform: rotateY(-5deg);
  transition: .4s;
}

.interface:hover {
  transform: rotateY(0) translateY(-8px);
  border-color: rgba(167,139,250,.5);
}

.interface-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  color: white;
  font-size: 13px;
  font-weight: 700;
}

.status {
  color: #6EE7B7;
  font-size: 11px;
}

.preview {
  padding: 25px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 80% 10%,
    rgba(127,91,255,.3),
    transparent 50%),
    #202440;
  min-height: 180px;
}

.preview-icon {
  font-size: 30px;
  margin-bottom: 20px;
}

.preview h2 {
  font-size: 27px;
  margin-bottom: 10px;
}

.preview p {
  color: #A5A9C0;
  font-size: 13px;
}

.progress {
  height: 6px;
  margin-top: 25px;
  border-radius: 10px;
  background: #373B55;
  overflow: hidden;
}

.progress span {
  display: block;
  width: 75%;
  height: 100%;
  background: linear-gradient(90deg,#9667FF,#59B9F9);
  border-radius: inherit;
}

.tools {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 12px;
  margin-top: 15px;
}

.tool {
  text-align: center;
  padding: 16px 8px;
  border-radius: 12px;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.07);
  font-size: 12px;
  color: #C9C8DC;
}

.tool-icon {
  font-size: 22px;
  display: block;
  margin-bottom: 8px;
}

/* FLOATING BADGE */

.floating-badge {
  position: absolute;
  right: -25px;
  bottom: 50px;
  padding: 15px 20px;
  border-radius: 14px;
  background: rgba(37,38,66,.9);
  border: 1px solid rgba(255,255,255,.15);
  backdrop-filter: blur(15px);
  box-shadow: 0 15px 40px rgba(0,0,0,.3);
  animation: float 5s ease-in-out infinite;
  font-size: 12px;
}

/* FOOTER NOTE */

.trust {
  margin-top: 35px;
  color: #777D96;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 9px;
}

/* RESPONSIVE */

@media(max-width: 900px) {
  .hero {
    padding: 0 5%;
  }

  .hero-content {
    gap: 35px;
  }

  .floating-badge {
    right: -10px;
  }
}

@media(max-width: 700px) {
  .navbar {
    height: 70px;
  }

  .nav-links a:not(.nav-btn) {
    display: none;
  }

  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    padding: 65px 0;
    gap: 65px;
  }

  .hero h1 {
    letter-spacing: -2px;
  }

  .description {
    margin-left: auto;
    margin-right: auto;
  }

  .actions {
    justify-content: center;
  }

  .trust {
    justify-content: center;
  }

  .interface {
    transform: none;
  }

  .floating-badge {
    right: 0;
    bottom: -35px;
  }
}

@media(max-width: 380px) {
  .hero h1 {
    font-size: 42px;
  }

  .btn {
    padding: 14px 17px;
  }
}

@media(prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
</style>
</head>

<body>

<section class="hero">

  <div class="orb orb-one"></div>
  <div class="orb orb-two"></div>

  <!-- NAVIGATION -->
  <nav class="navbar">

    <div class="logo">
      <div class="logo-icon">✦</div>
      NEXORA
    </div>

    <div class="nav-links">
      <a href="#">Home</a>
      <a href="#features">Features</a>
      <a href="#about">About</a>
      <a href="#contact" class="nav-btn">Get Started ↗</a>
    </div>

  </nav>

  <!-- HERO CONTENT -->
  <div class="hero-content">

    <div class="hero-text">

      <div class="eyebrow">
        ✦ INTRODUCING THE FUTURE
      </div>

      <h1>
        Build Something
        <span class="gradient-text">
          Extraordinary.
        </span>
      </h1>

      <p class="description">
        Turn your imagination into reality with
        powerful tools, creative ideas and
        next-generation technology.
      </p>

      <div class="actions">

        <a href="#features" class="btn btn-primary">
          Explore Now ↗
        </a>

        <a href="#about" class="btn btn-secondary">
          Learn More →
        </a>

      </div>

      <div class="trust">
        ✦ Designed for creators and innovators
      </div>

    </div>

    <!-- RIGHT VISUAL -->
    <div class="visual">

      <div class="interface">

        <div class="interface-top">
          <span>✦ Creative Workspace</span>
          <span class="status">● Live Preview</span>
        </div>

        <div class="preview">

          <div class="preview-icon">✧</div>

          <h2>Ideas become reality.</h2>

          <p>Create. Design. Innovate.</p>

          <div class="progress">
            <span></span>
          </div>

        </div>

        <div class="tools">

          <div class="tool">
            <span class="tool-icon">🎨</span>
            Design
          </div>

          <div class="tool">
            <span class="tool-icon">⌘</span>
            Develop
          </div>

          <div class="tool">
            <span class="tool-icon">✦</span>
            Create
          </div>

        </div>

      </div>

      <div class="floating-badge">
        ✨ Creativity Without Limits
      </div>

    </div>

  </div>

</section>

</body>
</html>

    `,
    css: "",
    tags: ["Button", "Glassmorphism", "CTA", "Tailwind"],
    subject: "Component"
  }
];
