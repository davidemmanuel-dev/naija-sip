// EFFECTS: real ingredients, bubbles, bouncing letters, intro

// 0. Calm mode: true if this phone or computer is set to "reduce motion"
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 2. Which pictures belong to which drink (same order as the drinks list)
const ingredients = [
  ["pod-1.webp", "pod-2.webp", "leaf.webp", "pod-3.webp"], // Zobo
  ["lime.webp", "orange.webp", "cucumber.webp", "mint.webp"], // Chapman
  ["millet.webp", "ginger.webp", "clove.webp"], // Kunu
  ["nut-1.webp", "nut-2.webp", "nut-3.webp", "nut-4.webp"], // Tigernut
];

// 3. Where they sit: [left %, top %, size in px, depth]
// depth 0 = far away (blurred), 2 = close to you
const spots = [
  [6, 15, 80, 2], [84, 13, 58, 0], [2, 39, 56, 1], [86, 37, 92, 2],
  [12, 58, 66, 1], [80, 61, 60, 1], [5, 85, 90, 2], [83, 86, 72, 1],
  [22, 26, 34, 0], [72, 49, 36, 0], [46, 93, 40, 0], [66, 4, 42, 1],
  // extra pieces, to make it fuller
  [16, 6, 52, 1], [93, 5, 66, 2], [14, 27, 74, 2], [78, 22, 64, 1],
  [93, 52, 50, 1], [1, 65, 62, 1], [20, 76, 70, 2], [73, 75, 56, 2],
  [30, 4, 40, 0], [91, 73, 44, 0], [27, 92, 58, 1], [68, 90, 62, 1],
];

// 4. Make one empty picture for every spot
const field = document.createElement("div");
field.className = "field";
document.body.appendChild(field);

const pieces = spots.map(([left, top, size, depth]) => {
  const box = document.createElement("div");
  box.className = "piece depth-" + depth;
  box.style.left = left + "%";
  box.style.top = top + "%";
  box.style.setProperty("--size", size + "px");
  const img = document.createElement("img");
  img.alt = "";
  box.appendChild(img);
  field.appendChild(box);
  return { box, img, depth };
});

// 5. Throw the ingredients out from behind the glass
function scatter(number) {
  const list = ingredients[number];
  pieces.forEach(({ box, img }, i) => {
    img.src = list[i % list.length];
    gsap.fromTo(
      img,
      {
        x: window.innerWidth / 2 - box.offsetLeft,
        y: window.innerHeight / 2 - box.offsetTop,
        scale: 0,
        rotation: gsap.utils.random(-360, 360),
      },
      {
        x: 0,
        y: 0,
        scale: 1,
        rotation: gsap.utils.random(-40, 40),
        duration: 1.2,
        delay: i * 0.03,
        ease: "expo.out",
        overwrite: true,
      },
    );
  });
}

// 6. Keep them floating, each at its own speed
pieces.forEach(({ box }) => {
  if (calm) return;
  gsap.to(box, {
    y: gsap.utils.random(-28, 28),
    x: gsap.utils.random(-12, 12),
    rotation: gsap.utils.random(-25, 25),
    duration: gsap.utils.random(2.5, 4.5),
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
});

// 7. Move with the mouse: close pieces move more, so it feels deep
window.addEventListener("pointermove", (event) => {
  if (calm) return;
  const dx = event.clientX / window.innerWidth - 0.5;
  const dy = event.clientY / window.innerHeight - 0.5;
  pieces.forEach(({ box, depth }) => {
    gsap.to(box, {
      xPercent: dx * (depth + 1) * -30,
      yPercent: dy * (depth + 1) * -30,
      duration: 0.8,
      overwrite: "auto",
    });
  });
});

// 8. Bubbles that rise up the screen
for (let i = 0; i < (calm ? 0 : 18); i++) {
  const bubble = document.createElement("span");
  bubble.className = "bubble";
  const size = gsap.utils.random(5, 14);
  bubble.style.width = bubble.style.height = size + "px";
  bubble.style.left = gsap.utils.random(0, 98) + "%";
  field.appendChild(bubble);
  gsap.fromTo(
    bubble,
    { y: 0 },
    {
      y: () => -window.innerHeight - 40,
      duration: gsap.utils.random(6, 12),
      delay: gsap.utils.random(0, 8),
      ease: "none",
      repeat: -1,
    },
  );
}

// 9. Make the drink name jump in one letter at a time
function bounceName() {
  const title = document.querySelector("h1");
  const word = title.textContent;
  // screen readers hear the whole word, not one letter at a time
  title.setAttribute("aria-label", word);
  title.innerHTML = word
    .split("")
    .map((l) => '<span aria-hidden="true">' + l + "</span>")
    .join("");
  fitName();
  gsap.from("h1 span", {
    yPercent: 60,
    rotation: 14,
    opacity: 0,
    duration: 0.7,
    stagger: 0.05,
    ease: "back.out(2)",
  });
}

// 10. The glass gently bobs up and down
if (!calm) {
  gsap.to(".photo", { y: -14, duration: 2.2, ease: "sine.inOut", repeat: -1, yoyo: true });
}

// 11. Put a small picture on each button
document.querySelectorAll("nav button").forEach((button) => {
  const name = button.textContent.trim().toLowerCase();
  button.innerHTML = '<img src="' + name + '.webp" alt="" />' + button.textContent;
});

// 12. Changing drinks: first the old one leaves, then the new one arrives
const plainShowDrink = showDrink;
let latest = 0; // counts taps, so only the last tap wins
let firstTime = true;
showDrink = function (number) {
  const myTurn = ++latest;

  // light up the tapped button straight away
  document.querySelectorAll("nav button").forEach((button, i) => {
    button.classList.toggle("chosen", i === number);
  });

  function arrive() {
    if (myTurn !== latest) return; // another button was tapped meanwhile
    plainShowDrink(number);
    scatter(number);
    bounceName();
  }

  // the very first drink has nothing to say goodbye to
  if (firstTime) {
    firstTime = false;
    arrive();
    return;
  }

  // get the new glass picture ready while the old one leaves
  const next = new Image();
  next.src = drinks[number].name.toLowerCase() + ".webp";
  const pictureReady = next.decode().catch(() => {});

  const leaving = gsap
    .timeline()
    .to(".photo", { x: -90, rotation: -8, opacity: 0, duration: 0.3, ease: "power2.in", overwrite: "auto" }, 0)
    .to(["h1", "main p", ".wave"], { opacity: 0, duration: 0.25, ease: "power1.in", overwrite: "auto" }, 0)
    .to(pieces.map((piece) => piece.img), { scale: 0, duration: 0.3, ease: "power2.in", overwrite: true }, 0);

  // wait for both, then bring in the new drink
  Promise.all([leaving.then(), pictureReady]).then(arrive);
};

// 13. Opening title, then show the first drink
const intro = document.createElement("div");
intro.className = "intro";
intro.innerHTML = "<strong>NAIJA SIP</strong><span>Every sip, a different taste</span>";
document.body.appendChild(intro);

const opening = gsap
  .timeline()
  .from(".intro strong", { scale: 2.2, opacity: 0, duration: 0.8, ease: "expo.out" })
  .from(".intro span", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
  .to(".intro", { yPercent: -100, duration: 0.7, ease: "power3.inOut", delay: 0.6 })
  .call(() => showDrink(current), null, "-=0.4")
  .call(() => intro.remove());

// 14. A tap or key press skips the opening title
intro.addEventListener("click", () => opening.progress(1));
window.addEventListener("keydown", () => {
  if (intro.isConnected) opening.progress(1);
});

// 15. Left and right arrow keys change the drink
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") change(1);
  if (event.key === "ArrowLeft") change(-1);
});

// 16. Download all the pictures early, so there is no waiting later
ingredients
  .flat()
  .concat(drinks.map((d) => d.name.toLowerCase() + ".webp"))
  .concat("splash-red.webp", "splash-cream.webp")
  .forEach((file) => (new Image().src = file));

// 17. In calm mode, skip the opening and make changes almost instant
if (calm) {
  opening.progress(1);
  gsap.globalTimeline.timeScale(100);
}
