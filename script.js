
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const wasOpen = navigation.classList.contains("open");

    closeMenu();

    if (wasOpen) {
      menuButton.focus();
    }
  }
});

document.addEventListener("click", (event) => {
  const clickedInNavigation = navigation.contains(event.target);
  const clickedMenuButton = menuButton.contains(event.target);

  if (!clickedInNavigation && !clickedMenuButton) {
    closeMenu();
  }
});

const desktopMedia = window.matchMedia("(min-width: 761px)");

desktopMedia.addEventListener("change", (event) => {
  if (event.matches) {
    closeMenu();
  }
})

const revealElements = document.querySelectorAll(".reveal");

let revealObserver = null;

if (
  "IntersectionObserver" in window &&
  !reducedMotion.matches
) {
  document.documentElement.classList.add("js-motion");

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Une section ne s’anime qu’une fois.
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}
const progressBar = document.querySelector(".scroll-progress");
const city = document.querySelector(".city");

let scrollScheduled = false;

function updateScrollEffects() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;
  const safeProgress = Math.max(
    0,
    Math.min(100, progress)
  );

  progressBar.style.width = `${safeProgress}%`;
  if (
    !reducedMotion.matches &&
    window.scrollY < window.innerHeight
  ) {
    const movement = window.scrollY * 0.18;

    city.style.translate = `0 ${movement}px`;
  }

  if (reducedMotion.matches) {
    city.style.translate = "none";
  }

  scrollScheduled = false;
}

function requestScrollUpdate() {
  if (!scrollScheduled) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollScheduled = true;
  }
}

window.addEventListener(
  "scroll",
  requestScrollUpdate,
  { passive: true }
);

window.addEventListener(
  "resize",
  requestScrollUpdate
);

window.addEventListener(
  "load",
  requestScrollUpdate
);

updateScrollEffects();

const finePointer = window.matchMedia("(pointer: fine)");

let pointerScheduled = false;
let pointerX = -1000;
let pointerY = -1000;

function updatePointerGlow() {
  document.documentElement.style.setProperty(
    "--x",
    `${pointerX}px`
  );

  document.documentElement.style.setProperty(
    "--y",
    `${pointerY}px`
  );

  pointerScheduled = false;
}

window.addEventListener(
  "pointermove",
  (event) => {
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!pointerScheduled) {
      window.requestAnimationFrame(updatePointerGlow);
      pointerScheduled = true;
    }
  },
  { passive: true }
);
document.documentElement.addEventListener(
  "pointerleave",
  () => {
    pointerX = -1000;
    pointerY = -1000;

    updatePointerGlow();
  }
);


const copyEmailButton = document.querySelector("#copy-email");
const copyFeedback = document.querySelector("#copy-feedback");

const emailAddress = "temirovdenil@gmail.com";

let feedbackTimeout;

copyEmailButton.addEventListener("click", async () => {
  window.clearTimeout(feedbackTimeout);

  try {
    await navigator.clipboard.writeText(emailAddress);

    copyFeedback.textContent = "Adresse copiée !";

    feedbackTimeout = window.setTimeout(() => {
      copyFeedback.textContent = "";
    }, 4000);
  } catch {
    copyFeedback.textContent =
      `Adresse à copier : ${emailAddress}`;
  }
});


reducedMotion.addEventListener("change", (event) => {
  if (event.matches) {
    document.documentElement.classList.remove("js-motion");

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

    if (revealObserver) {
      revealObserver.disconnect();
    }

    city.style.translate = "none";

    pointerX = -1000;
    pointerY = -1000;

    updatePointerGlow();
  }

  requestScrollUpdate();
});