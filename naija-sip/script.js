const drinks = [
  {
    name: "Zobo",
    line: "Sharp, spicy and deep red.",
    bg: "#6d0c27",
    liquid: "#e3184e",
    text: "#fff3f5",
  },
  {
    name: "Chapman",
    line: "The party drink, bright with citrus.",
    bg: "#a82d06",
    liquid: "#ff6b35",
    text: "#fff6ee",
  },
  {
    name: "Kunu",
    line: "Cool millet with a ginger kick.",
    bg: "#f0dfb4",
    liquid: "#cf9f50",
    text: "#38280a",
  },
  {
    name: "Tigernut",
    line: "Creamy, nutty and naturally sweet.",
    bg: "#d3ad7d",
    liquid: "#f7ead0",
    text: "#2b1707",
  },
];

function showDrink(number) {
  const drink = drinks[number];
  current = number;

  gsap.fromTo("h1", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
  gsap.fromTo(
    "p",
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, delay: 0.2 },
  );
  document.querySelector("h1").style.fontSize =
    "min(" + 170 / drink.name.length + "vw, 48vh)";
  gsap.fromTo(
    ".drink",
    { height: "0%" },
    { height: "80%", duration: 1.2, ease: "power2.out" },
  );
  gsap.fromTo(
    ".glass",
    { rotation: -10 },
    { rotation: 0, duration: 1, ease: "elastic.out(1, 0.4)" },
  );

  document.body.style.background = drink.bg;
  document.body.style.color = drink.text;
  document.querySelector("h1").textContent = drink.name;
  document.querySelector("p").textContent = drink.line;
  document.querySelector(".drink").style.background = drink.liquid;
  document.querySelector(".glass").style.borderColor = drink.text;

  gsap.set(".leaf", { background: drink.liquid });
}
showDrink(0);
gsap.to(".leaf", {
  y: 30,
  rotation: 40,
  duration: 3,
  ease: "sine.inOut",
  stagger: { each: 0.4, repeat: -1, yoyo: true },
});
var current = 0;
var busy = false;

function change(step) {
  if (busy) return;
  busy = true;

  showDrink((current + step + drinks.length) % drinks.length);

  gsap.delayedCall(1.2, () => (busy = false));
}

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
