// 1. The drinks
const drinks = [
  {
    name: "Zobo",
    line: "Sharp, spicy and deep red.",
    bg: "#6d0c27",
    text: "#fff3f5",
  },
  {
    name: "Chapman",
    line: "The party drink, bright with citrus.",
    bg: "#a82d06",
    text: "#fff6ee",
  },
  {
    name: "Kunu",
    line: "Cool millet with a ginger kick.",
    bg: "#f0dfb4",
    text: "#38280a",
  },
  {
    name: "Tigernut",
    line: "Creamy, nutty and naturally sweet.",
    bg: "#d3ad7d",
    text: "#2b1707",
  },
];

// 2. What we need to remember
var current = 0; // which drink is showing
var busy = false; // true while a drink is changing

// 3. Show one drink
function showDrink(number) {
  const drink = drinks[number];
  const old = drinks[current];
  current = number;

  // change the words and colours
  document.querySelector("h1").textContent = drink.name;
  document.querySelector("p").textContent = drink.line;
  document.body.style.background = old.bg;
  const splash = document.querySelector(".splash");
  splash.style.background = drink.bg;
  gsap.fromTo(
    splash,
    { clipPath: "circle(0% at 50% 55%)" },
    {
      clipPath: "circle(90% at 50% 55%)",
      duration: 0.8,
      ease: "power2.inOut",
      overwrite: true,
    },
  );
  document.body.style.color = drink.text;

  // change the drink picture
  const photo = document.querySelector(".photo");
  photo.src = drink.name.toLowerCase() + ".webp";
  photo.alt = "Glass of " + drink.name;

  // change the splash behind the glass
  const wave = document.querySelector(".wave");
  const creamy = drink.name === "Kunu" || drink.name === "Tigernut";
  wave.src = creamy ? "splash-cream.webp" : "splash-red.webp";
  gsap.fromTo(
    wave,
    { scale: 0.3, rotation: -25, opacity: 0 },
    { scale: 1, rotation: 0, opacity: 1, duration: 1.1, ease: "power3.out" },
  );

  document
    .querySelectorAll(".leaf")
    .forEach((leaf) => (leaf.innerHTML = art[number]));
  gsap.fromTo(
    ".leaf svg",
    { scale: 0, rotation: -90 },
    {
      scale: 1,
      rotation: 0,
      duration: 0.7,
      ease: "back.out(2)",
      stagger: 0.08,
    },
  );
  fitName();

  // animate
  gsap.fromTo("h1", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
  gsap.fromTo(
    "p",
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, delay: 0.2 },
  );
  gsap.fromTo(
    ".photo",
    { x: 120, rotation: 12, opacity: 0 },
    { x: 0, rotation: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)" },
  );
}

// 4. Squeeze long names so they fit the screen
function fitName() {
  const title = document.querySelector("h1");
  const space = document.documentElement.clientWidth * 0.92;
  const squeeze = Math.min(1, space / title.offsetWidth);
  gsap.set(title, { scaleX: squeeze });
}

// 5. Go to the next (1) or previous (-1) drink
function change(step) {
  if (busy) return;
  busy = true;
  showDrink((current + step + drinks.length) % drinks.length);
  gsap.delayedCall(1.2, () => (busy = false));
}

// 6. Start everything
showDrink(0);
document.fonts.ready.then(fitName);
window.addEventListener("resize", fitName);

gsap.to(".leaf", {
  y: 30,
  rotation: 40,
  duration: 3,
  ease: "sine.inOut",
  stagger: { each: 0.4, repeat: -1, yoyo: true },
});

// 7. Scroll and swipe
gsap.registerPlugin(Observer);

Observer.create({
  type: "wheel,touch",
  wheelSpeed: -1,
  tolerance: 10,
  preventDefault: true,
  ignore: "button",
  onUp: () => change(1),
  onDown: () => change(-1),
});
