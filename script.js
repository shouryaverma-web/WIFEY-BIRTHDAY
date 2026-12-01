/* =========================================
   ANSHIKA — MY LITTLE TEDDY WORLD
   Main JavaScript Experience
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const scenes = [...document.querySelectorAll(".scene")];
  const nextButton = document.querySelector("#nextButton");
  const backButton = document.querySelector("#backButton");
  const currentScene = document.querySelector("#currentScene");
  const progressDots = [...document.querySelectorAll(".progress-dot")];

  const worldStars = document.querySelector("#worldStars");
  const effectLayer = document.querySelector("#effectLayer");

  const openLetterButton = document.querySelector("#openLetter");
  const envelope = document.querySelector("#envelope");
  const letterHint = document.querySelector("#letterHint");

  const openGiftButton = document.querySelector("#openGift");
  const giftBox = document.querySelector("#giftBox");
  const giftReveal = document.querySelector("#giftReveal");

  const reasonsGrid = document.querySelector("#reasonsGrid");
  const teddyTemplate = document.querySelector("#teddyTemplate");

  let activeScene = 0;
  let isTransitioning = false;

  /* STARS */
  function createStars() {
    if (!worldStars) return;

    worldStars.innerHTML = "";

    for (let i = 0; i < 65; i++) {
      const star = document.createElement("span");
      star.className = "star";

      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 4}s`;
      star.style.animationDuration = `${2 + Math.random() * 4}s`;

      worldStars.appendChild(star);
    }
  }

  /* FLOATING HEARTS */
  function createHearts(amount = 12) {
    if (!effectLayer) return;

    for (let i = 0; i < amount; i++) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = ["💗", "💕", "💖", "✨"][i % 4];

      heart.style.left = `${Math.random() * 90 + 5}%`;
      heart.style.animationDelay = `${Math.random() * 1.5}s`;

      effectLayer.appendChild(heart);

      setTimeout(() => heart.remove(), 4500);
    }
  }

  /* TEDDY MOUNTS */
  function mountTeddies() {
    if (!teddyTemplate) return;

    document.querySelectorAll("[data-teddy]").forEach((mount) => {
      mount.innerHTML = "";
      mount.appendChild(teddyTemplate.content.cloneNode(true));
    });
  }

  /* REASONS CARDS */
  function createReasons() {
    if (!reasonsGrid || reasonsGrid.children.length > 0) return;

    const reasons = [
      ["💗", "Your Smile", "It makes every moment feel special."],
      ["🧸", "Your Cuteness", "You bring happiness in little things."],
      ["🌷", "Your Heart", "Your kindness means so much."],
      ["✨", "Your Magic", "You make ordinary days memorable."],
      ["🌙", "Your Presence", "Everything feels brighter with you."],
      ["🎀", "Simply You", "There is no one quite like you."]
    ];

    reasons.forEach(([emoji, title, description], index) => {
      const card = document.createElement("article");
      card.className = "reason-card";
      card.style.animationDelay = `${index * 100}ms`;

      card.innerHTML = `
        <span class="reason-emoji">${emoji}</span>
        <h3>${title}</h3>
        <p>${description}</p>
      `;

      reasonsGrid.appendChild(card);
    });
  }

  /* SCENE NAVIGATION */
  function updateNavigation() {
    if (currentScene) {
      currentScene.textContent =
        `${String(activeScene + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
    }

    if (backButton) {
      backButton.disabled = activeScene === 0;
    }

    if (nextButton) {
      nextButton.textContent =
        activeScene === scenes.length - 1 ? "Replay ✨" : "Next Scene →";
    }

    progressDots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeScene);
    });
  }

  function goToScene(index) {
    if (
      isTransitioning ||
      index < 0 ||
      index >= scenes.length ||
      index === activeScene
    ) {
      return;
    }

    isTransitioning = true;

    const previousScene = scenes[activeScene];
    const nextScene = scenes[index];

    previousScene.classList.add("leaving");
    previousScene.classList.remove("active");

    setTimeout(() => {
      previousScene.classList.remove("leaving");
      nextScene.classList.add("active");

      activeScene = index;
      updateNavigation();

      if (index === 3) createReasons();
      if (index === 7) createHearts(20);

      setTimeout(() => {
        isTransitioning = false;
      }, 850);
    }, 250);
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      if (activeScene === scenes.length - 1) {
        goToScene(0);
      } else {
        goToScene(activeScene + 1);
      }
    });
  }

  if (backButton) {
    backButton.addEventListener("click", () => {
      goToScene(activeScene - 1);
    });
  }

  progressDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const destination = Number(dot.dataset.go);
      if (Number.isInteger(destination)) goToScene(destination);
    });
  });

  /* KEYBOARD NAVIGATION */
  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      goToScene(activeScene + 1);
    }

    if (event.key === "ArrowLeft") {
      goToScene(activeScene - 1);
    }
  });

  /* LOVE LETTER */
  if (openLetterButton && envelope) {
    openLetterButton.addEventListener("click", () => {
      const isOpen = envelope.classList.toggle("open");

      openLetterButton.textContent = isOpen
        ? "Close Letter 💌"
        : "Open My Letter 💌";

      if (letterHint) {
        letterHint.textContent = isOpen
          ? "A little message, made with love 💗"
          : "Tap to open your special letter";
      }

      if (isOpen) createHearts(10);
    });
  }

  /* BIRTHDAY GIFT */
  if (openGiftButton && giftBox) {
    openGiftButton.addEventListener("click", () => {
      giftBox.classList.toggle("opened");

      const opened = giftBox.classList.contains("opened");

      if (giftReveal) {
        giftReveal.classList.toggle("visible", opened);
      }

      openGiftButton.textContent = opened
        ? "A Gift Full of Love 💗"
        : "Open Your Gift 🎁";

      if (opened) createHearts(18);
    });
  }

  /* INITIALIZE */
  createStars();
  mountTeddies();
  updateNavigation();

  console.log("Anshika's Teddy World is ready! 🧸💗");
});