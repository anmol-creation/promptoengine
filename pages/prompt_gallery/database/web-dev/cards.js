export const cardsData = [
  {
    id: "wd-card-01",
    category: "Cards",
    title: "Glassmorphism Profile Card",
    prompt: "Design a profile card with glassmorphism effect, subtle border, blurred background, containing a profile image, name, role, and social links.",
    html: `
<div class="flex items-center justify-center p-8" style="background-image: linear-gradient(to right top, #d16ba5, #c777b9, #ba83ca, #aa8fd8, #9a9ae1, #8aa7ec, #79b3f4, #69bff8, #52cffe, #41dfff, #46eefa, #5ffbf1);">
  <div class="flex flex-col items-center max-w-sm p-6 space-y-4 bg-white border border-white rounded-2xl shadow-xl bg-opacity-20 backdrop-filter backdrop-blur-lg">
    <img src="https://i.pravatar.cc/150?img=32" alt="Profile" class="w-24 h-24 rounded-full border-2 border-white shadow-md object-cover">
    <div class="text-center">
      <h2 class="text-xl font-bold text-gray-800">Jane Doe</h2>
      <p class="text-sm font-medium text-gray-600">Frontend Developer</p>
    </div>
    <div class="flex space-x-3">
      <button class="p-2 text-gray-700 bg-white bg-opacity-50 rounded-full hover:bg-opacity-100 transition-all">♡</button>
      <button class="p-2 text-gray-700 bg-white bg-opacity-50 rounded-full hover:bg-opacity-100 transition-all">✉</button>
      <button class="p-2 text-gray-700 bg-white bg-opacity-50 rounded-full hover:bg-opacity-100 transition-all">↗</button>
    </div>
  </div>
</div>
    `,
    css: "",
    tags: ["Card", "Profile", "Glassmorphism"],
    subject: "Component"
  },
  {
    
    id: "wd-card-02",
    category: "Cards",
    title: "Glassmorphism CTA",
    prompt: "Create a visually stunning, premium-quality modern UI card component using HTML, CSS, and vanilla JavaScript. Component Name: Premium Gradient Glassmorphism Card Design Category: Modern Interactive Content Card Design Style: - Premium Dark UI with Glassmorphism - Elegant purple, indigo and blue ambient gradients.- Sophisticated rounded corners.- Subtle translucent borders. - Soft ambient glow effects. Card Structure:1. Top section with a modern icon.2. Small status badge such as (POPULAR).3. Bold, elegant card heading. 4. Short descriptive paragraph. 5. Bottom section with a subtle divider. 6. Footer text and a stylish arrow icon.Visual Effects:- Smooth gradient background.- Subtle blurred radial glow.- Glass-like border and depth.- Soft shadows.- Balanced spacing and typography.Hover Animations:- Card smoothly lifts upward.- Border glow becomes more visible.- Ambient background glow intensifies.- Arrow icon rotates smoothly.- All transitions should feel natural and premium. Technical Requirements: - Pure HTML, CSS and vanilla JavaScript. - Fully responsive on mobile, tablet and desktop.- Clean and reusable code- Use CSS variables for easy customization.- Proper semantic HTML and accessibility.- No external libraries or frameworks.- Avoid excessive animations and visual clutter.Background: #0c0c16 Card Title: Creative Studio Description: Transform your creative ideas into stunning digital experiences with modern tools. Final Goal: Create a polished, futuristic, production-ready card that looks like a premium SaaS product interface rather than a basic HTML card.",
    html: `

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Modern Premium Card</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0c0c16;
  font-family: Arial, sans-serif;
  padding: 20px;
}

.card {
  position: relative;
  width: 100%;
  max-width: 340px;
  padding: 26px;
  border-radius: 22px;
  background: linear-gradient(
    145deg,
    rgba(35, 36, 65, 0.95),
    rgba(17, 19, 36, 0.98)
  );
  border: 1px solid rgba(255,255,255,0.12);
  overflow: hidden;
  transition: 0.4s ease;
  box-shadow: 0 15px 45px rgba(0,0,0,0.35);
}

.card::before {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  top: -90px;
  right: -60px;
  background: #7655f7;
  filter: blur(90px);
  opacity: 0.35;
  transition: 0.4s ease;
}

.card:hover {
  transform: translateY(-10px);
  border-color: rgba(167,139,250,0.6);
  box-shadow: 0 25px 60px rgba(104,80,220,0.2);
}

.card:hover::before {
  opacity: 0.65;
}

.card-content {
  position: relative;
  z-index: 1;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.card-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  font-size: 23px;
  color: #c4b5fd;
  background: rgba(139,92,246,0.18);
  border: 1px solid rgba(167,139,250,0.2);
}

.badge {
  padding: 7px 12px;
  border-radius: 20px;
  color: #86efac;
  background: rgba(34,197,94,0.12);
  font-size: 11px;
  font-weight: 600;
}

.card h2 {
  color: #fff;
  font-size: 25px;
  margin-bottom: 12px;
}

.card p {
  color: #a5a9c0;
  font-size: 14px;
  line-height: 1.7;
}

.card-footer {
  margin-top: 25px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-footer span {
  color: #c4c6d5;
  font-size: 12px;
}

.arrow {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg,#8b5cf6,#4f46e5);
  color: white;
  font-size: 20px;
  transition: 0.3s ease;
}

.card:hover .arrow {
  transform: rotate(45deg);
}

</style>
</head>

<body>

<div class="card" onclick="openCard()">
  <div class="card-content">

    <div class="card-top">
      <div class="card-icon">✦</div>
      <span class="badge">POPULAR</span>
    </div>

    <h2>Creative Studio</h2>

    <p>
      Transform your creative ideas into stunning
      digital experiences with modern tools.
    </p>

    <div class="card-footer">
      <span>Explore features</span>
      <div class="arrow">↗</div>
    </div>

  </div>
</div>

<script>
function openCard() {
  alert("Card Clicked!");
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
    
    id: "wd-btn-02",
    category: "Button",
    title: "Glassmorphism CTA",
    prompt: "Design a premium, modern Floating 3D Image Showcase Card using HTML, CSS and vanilla JavaScript.Design requirements: - Elegant dark background with a premium aesthetic.- Large cinematic image at the top.- Rounded 24px card corners.- Floating glassmorphism badge on the top-left- Floating rating badge on the top-right.- Smooth image zoom on hover.- Premium title and subtle description.- Bottom footer with an elegant CTA and animated arrow.- Soft depth shadows and subtle glowing effects.- Smooth card lift and scale animation on hover.- Responsive layout for all screen sizes.- Clean semantic HTML and reusable CSS.- No external frameworks or unnecessary dependencies.The final result should look like a high-end travel, photography or creative portfolio website component.",
    html: `

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Floating Image Card</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: #0c0e17;
  font-family: Arial, sans-serif;
}

.card {
  width: 100%;
  max-width: 360px;
  border-radius: 24px;
  overflow: hidden;
  background: #171a29;
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
  transition: transform 0.4s ease,
              box-shadow 0.4s ease;
}

.card:hover {
  transform: translateY(-10px) scale(1.015);
  box-shadow: 0 28px 65px rgba(91,75,190,0.25);
}

.image-area {
  position: relative;
  height: 230px;
  overflow: hidden;
}

.image-area img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s ease;
}

.card:hover .image-area img {
  transform: scale(1.1);
}

.image-area::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(12,14,23,0.5),
    transparent 65%
  );
  pointer-events: none;
}

.tag {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  padding: 8px 13px;
  border-radius: 30px;
  background: rgba(255,255,255,0.16);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.25);
  color: white;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
}

.rating {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  padding: 8px 12px;
  border-radius: 30px;
  background: rgba(15,15,25,0.55);
  backdrop-filter: blur(12px);
  color: white;
  font-size: 12px;
}

.content {
  padding: 23px;
}

.content h2 {
  color: white;
  font-size: 24px;
  margin-bottom: 12px;
}

.content p {
  color: #a4a9bb;
  font-size: 14px;
  line-height: 1.7;
}

.footer {
  margin-top: 23px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer span {
  color: #b9a7ff;
  font-size: 13px;
  font-weight: 600;
}

.action {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: linear-gradient(135deg,#8b5cf6,#4f46e5);
  color: white;
  font-size: 22px;
  transition: 0.3s ease;
  cursor: pointer;
}

.card:hover .action {
  transform: rotate(45deg);
  box-shadow: 0 5px 20px #7655f766;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition: none !important;
  }
}
</style>
</head>

<body>

<div class="card" onclick="explore()">

  <div class="image-area">
    <img
      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
      alt="Beautiful mountain landscape"
    >

    <span class="tag">✦ FEATURED</span>
    <span class="rating">★ 4.9</span>
  </div>

  <div class="content">

    <h2>Beyond The Horizon</h2>

    <p>
      Discover beautiful places and explore
      the world from a new perspective.
    </p>

    <div class="footer">
      <span>Explore collection</span>
      <div class="action">↗</div>
    </div>

  </div>
</div>

<script>
function explore() {
  alert("Exploring the collection!");
}
</script>

</body>
</html>

    `,
    css: "",
    tags: ["Button", "Glassmorphism", "CTA", "Tailwind"],
    subject: "Component"
  
  }
];
