const pages = [
  {
    type: "memory",
    title: "Our First video call",
    text: `Well tujhe nhi pata hoga i took a first ss of our video call and from that 
    onwards it become our best routine of the day we can't stay without vc.
    I still remember tujhe nhi karna vc and tune wifi band kiya aur natak kiya net gaya karke but next 
    day kuch toh kaam tha karke tune hi kiya vc and fir maine voh hi continue kiya and see now merse 
    jyada tu merko karte hai which i like that.`,
    image: "./memory-walk.jpg",
    note: "This holds an emotion"
  },

  {
    type: "memory",
    title: "First picture together ",
    text: `This the moment i was waiting for i used to think school ke time par ek pic liya hota saathami so i would have 
    stored that but ig we didn't got a single chance so even after talking to many days we took our pic on 17/02/2026 after
    4 months but uss din se we are storing each and every picture together where ever go and i didn't imagined ever ki 
    we will have a pic of us together and ik these will continue forever `,
    image: "./memory-laugh.jpeg",
    note: "ordinary day converted into life time memory ."
  },

  {
    type: "letter",
    title: "My dream got fulfilled",
    text: `Jab Jab you posted ur story in a saree i wished bhai live dekhu isko yaad hai kya ek baar u said ki traditional day hai 
    college mai 11th mai we used to talk i was like ek hope rakha tha dekhne milega but nhi mila and later on fir stories par dekha 
    yaad hai na we were fighting voh time par then i thaught sort hojayega aur mai tujhe dekhne ayya i just came to see you in saree 
    bas aur kuch nhi and i felt like bhai kya dikhte hai yeh madam itne mast kaise dikhte hai literally i can't express that felling 
    i don't have words to express that  .`,
    image: "./memory-letter.jpeg",
    note: "Just my baby in her beautiful version"
  },

  {
    type: "memory",
    title: "Movie date with something different ",
    text: `Tune yeh movie ko anne ke liye kitna mana kiya costly hai yeh hai voh hai addhu mummy nhi bhejege iddhi adhhi but we ended 
    up with something extra ordinary memories this will be stay with us for life time our first "Kiss" baby i never imagined we will kiss 
    karke like never i never had thaught of it but we did it not one time but many times and i love the way u initiated it cuz maine toh sirf 
    socha and i told you but u made it real and i can't tell you how much i was happy i was like wait what we kissed aise i got into shocked `,
    image: "./memory-window.jpeg",
    note: "You feel like home to me."
  },

  {
    type: "promise",
    title: "Picture which feels like a mother to me ",
    text: `This i can't explain mai full mood off hoke ayya tha and u made my mood instantly on like this kuch nhi mujhe tu tere baate and tera pyaar 
    bas this is what i want with you ik how much u love me no ego nothing bas just pure love my life is simple college tu tera pyaar and bas i feel ur my 
    family a life partner jo kuch bhi hou rehege mere saath nh jayege and i hope u will stay like this only kuch bhi karu and whatever happens i want to re 
    create this picture this moment everyday in our future huhhh i miss that yaar bhai likhte likhte hi miss kar rha hou what should i tell you real mai 
    how much i miss you ik you will not leave me at any cost and at any moment I LOVE YOU So Much ❤❤❤ .`,
    image: "./memory-promise.jpg",
    note: "Me with my Chitti Kanna ."
  }
];

const loveText = `I love you. Not in a casual way, not in a temporary way, but in the way
 that makes my heart look for you in every tomorrow. I want to love you softly, truly, and I love you in that way this letter is not a casual letter 
 i want to make clear the things that i will choose you in my insecurities phase also i will stay with you i don't need anything u trust me right 
 that i will never leave you but the trust u get from me is from you only not from mine i stay with you because ik u will never leave me and its my 
 responsiblity to feel that same to you so i am not gonna leave you anyhow 8 months mai we have so much just imagine aage aur kitne hone so lets continue 
 that and keep trust on me kuch bhi hou i am Meghna's Pavan not someone else and I LOVE YOU so much ❤💕🫂`;

let pageIndex = 0;
let typingStarted = false;

const qs = (selector, root = document) => root.querySelector(selector);
const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

window.addEventListener("DOMContentLoaded", () => {
  initCanvas();
  initPetals();
  initCursor();
  initBook();
  initButtons();
  initLoveTyping();
});

function initPetals() {
  const layer = qs("#petalLayer");
  if (!layer) return;

  const total = window.innerWidth < 700 ? 18 : 34;

  for (let i = 0; i < total; i += 1) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--fall-time", `${9 + Math.random() * 11}s`);
    petal.style.setProperty("--sway", `${(Math.random() - 0.5) * 12}rem`);
    petal.style.animationDelay = `${Math.random() * -14}s`;

    layer.appendChild(petal);
  }
}

function initCanvas() {
  const canvas = qs("#skyCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = window.innerWidth < 700 ? 70 : 140;

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.18,
      vy: Math.random() * -0.18 - 0.03,
      warm: Math.random() > 0.6
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.y < -10) particle.y = window.innerHeight + 10;
      if (particle.x < -10) particle.x = window.innerWidth + 10;
      if (particle.x > window.innerWidth + 10) particle.x = -10;

      ctx.globalAlpha =
        0.22 + Math.sin(Date.now() * 0.002 + particle.x) * 0.1;

      ctx.fillStyle = particle.warm ? "#eab66f" : "#ef8bad";

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(draw);
  };

  resize();
  draw();

  window.addEventListener("resize", resize);
}

function initCursor() {
  const light = qs("#cursorLight");
  if (!light) return;

  window.addEventListener(
    "pointermove",
    (event) => {
      light.style.left = `${event.clientX}px`;
      light.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );
}

function initBook() {
  const dots = qs("#pageDots");

  if (!dots || !qs("#memoryBook")) return;

  pages.forEach((_, index) => {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.setAttribute("aria-label", `Open page ${index + 1}`);

    dot.addEventListener("click", () => setPage(index));

    dots.appendChild(dot);
  });

  qs("#prevPage").addEventListener("click", () =>
    setPage(pageIndex - 1)
  );

  qs("#nextPage").addEventListener("click", () =>
    setPage(pageIndex + 1)
  );

  setPage(0, false);
}

function setPage(nextIndex, animate = true) {
  if (!qs("#memoryBook")) return;

  pageIndex = (nextIndex + pages.length) % pages.length;

  const page = pages[pageIndex];
  const book = qs("#memoryBook");

  qs("#leftNumber").textContent = String(pageIndex + 1).padStart(2, "0");
  qs("#leftType").textContent = page.type;
  qs("#leftTitle").textContent = page.title;
  qs("#leftText").textContent = page.text;

  qs("#rightImage").src = page.image;
  qs("#rightImage").alt = `${page.title} illustration`;

  qs("#rightNote").textContent = page.note;

  qsa("#pageDots button").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === pageIndex);
  });

  if (animate) {
    book.classList.remove("is-turning");

    void book.offsetWidth;

    book.classList.add("is-turning");
  }
}

function initButtons() {
  const openBookButton = qs("#openBookButton");

  if (openBookButton) {
    openBookButton.addEventListener("click", () => {
      window.location.href = "memories.html";
    });
  }

  const revealPromise = qs("#revealPromise");

  if (revealPromise) {
    revealPromise.addEventListener("click", () => {
      window.location.href = "promise.html";
    });
  }

  const readAgain = qs("#readAgain");

  if (readAgain) {
    readAgain.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }

  const sendHearts = qs("#sendHearts");

  if (sendHearts) {
    sendHearts.addEventListener("click", (event) => {
      for (let i = 0; i < 28; i += 1) {
        createHeart(
          event.clientX || window.innerWidth / 2,
          event.clientY || window.innerHeight / 2
        );
      }
    });
  }
}

function initLoveTyping() {
  if (!qs("#love")) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !typingStarted) {
        typingStarted = true;
        typeLove();
      }
    },
    { threshold: 0.45 }
  );

  observer.observe(qs("#love"));
}

function typeLove() {
  const target = qs("#loveMessage");

  let index = 0;

  const tick = () => {
    target.textContent = loveText.slice(0, index);

    index += 1;

    if (index <= loveText.length) {
      setTimeout(tick, index % 10 === 0 ? 55 : 24);
    }
  };

  tick();
}

function createHeart(x, y) {
  const heart = document.createElement("span");

  heart.className = "floating-heart";

  heart.style.left = `${x + (Math.random() - 0.5) * 70}px`;
  heart.style.top = `${y + (Math.random() - 0.5) * 40}px`;

  heart.style.setProperty(
    "--x",
    `${(Math.random() - 0.5) * 14}rem`
  );

  heart.style.animationDelay = `${Math.random() * 0.18}s`;

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1500);
}