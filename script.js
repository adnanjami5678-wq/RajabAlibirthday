(() => {
  "use strict";

  const config = window.BIRTHDAY_CONFIG || {};
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const loader = qs("#loader");
  window.addEventListener("load", () => setTimeout(() => loader?.classList.add("hidden"), 650));

  const babyName = config.babyName || "Rajab Ali";
  qs("#babyName").textContent = babyName;
  qs("#navName").textContent = babyName;
  qs("#cakeTopperName").textContent = babyName;
  qs("#babyAge").textContent = config.babyAge || "1";
  qs("#ageUnit").innerHTML = `${config.ageUnit || "Saal"}<br>Ka`;
  qs("#ageTitle").textContent = `${babyName} - ${config.babyAge || "1"} ${config.ageUnit || "Saal"} Ka`;

  if (config.heroPhoto) {
    const heroImage = document.createElement("img");
    heroImage.src = config.heroPhoto;
    heroImage.alt = config.heroPhotoAlt || `${babyName} ki tasveer`;
    heroImage.fetchPriority = "high";
    heroImage.decoding = "async";
    heroImage.style.objectPosition = config.heroPhotoPosition || "center";
    qs("#heroPhoto").replaceChildren(heroImage);
  }

  const messageContainer = qs("#personalMessage");
  const renderLetter = (container, lines) => {
    (lines || []).forEach((line, index) => {
      if (!line) return;
      const paragraph = document.createElement("p");
      paragraph.textContent = line;
      paragraph.style.setProperty("--line-index", String(index));
      container.appendChild(paragraph);
    });
  };
  renderLetter(messageContainer, config.personalMessage);
  renderLetter(qs("#mamaMessage"), config.mamaMessage);

  const wishGrid = qs("#wishGrid");
  (config.wishes || []).forEach((wish) => {
    const card = document.createElement("article");
    card.className = "wish-card reveal";
    card.innerHTML = `<span class="wish-star">✦</span><p>${wish}</p><span class="wish-teddy">🧸</span>`;
    wishGrid.appendChild(card);
  });

  const gallery = qs("#gallery");
  const photos = Array.isArray(config.gallery) ? config.gallery : [];
  const galleryItems = Array.from({ length: 4 }, (_, index) => photos[index] || ({
    src: "",
    alt: `Rajab Ali ki pyari yaad ${index + 1}`
  }));

  galleryItems.forEach((photo, index) => {
    const item = document.createElement("article");
    item.className = "gallery-item reveal";
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.index = String(index);
    if (photo.src) {
      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.alt || `Rajab Ali ki yaad ${index + 1}`;
      image.loading = "lazy";
      image.decoding = "async";
      image.style.objectPosition = photo.position || "center 32%";
      button.setAttribute("aria-label", `${image.alt} dekhein`);
      button.appendChild(image);
    } else {
      button.setAttribute("aria-label", `Rajab Ali ki yaad ${index + 1} dekhein`);
      button.innerHTML = `<div class="gallery-placeholder"><span>♛</span><p>Rajab Ali ki yaad ${index + 1}<br>yahan tasveer lagayein</p></div>`;
    }
    item.appendChild(button);
    gallery.appendChild(item);
  });

  let currentPhoto = 0;
  const lightbox = qs("#lightbox");
  const lightboxContent = qs("#lightboxContent");
  const openLightbox = (index) => {
    currentPhoto = index;
    const photo = galleryItems[index];
    lightboxContent.replaceChildren();
    if (photo.src) {
      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = photo.alt || `Rajab Ali ki yaad ${index + 1}`;
      lightboxContent.appendChild(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "lightbox-placeholder";
      placeholder.innerHTML = "<span>♛</span>";
      const caption = document.createElement("p");
      caption.textContent = photo.alt || `Rajab Ali ki yaad ${index + 1}`;
      placeholder.appendChild(caption);
      lightboxContent.appendChild(placeholder);
    }
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
  };
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
  };
  const moveLightbox = (direction) => {
    currentPhoto = (currentPhoto + direction + galleryItems.length) % galleryItems.length;
    openLightbox(currentPhoto);
  };

  gallery.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (button) openLightbox(Number(button.dataset.index));
  });
  qs("#lightboxClose").addEventListener("click", closeLightbox);
  qs("#lightboxPrev").addEventListener("click", () => moveLightbox(-1));
  qs("#lightboxNext").addEventListener("click", () => moveLightbox(1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });

  const menuToggle = qs("#menuToggle");
  const navLinks = qs("#navLinks");
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  qsa(".nav-links a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const topbar = qs("#topbar");
  const pageSections = ["home", "memories", "message", "cake", "wishes", "mama-letter"]
    .map((id) => qs(`#${id}`));
  const pageNames = [
    "Ibtida",
    "Yaadein",
    "Rajab Ka Khat",
    "Umar Aur Cake",
    "Duayein",
    "Mama Ke Liye"
  ];
  const pageButtons = [
    "Click For Surprise 💙",
    "Agli Yaadon Ki Taraf →",
    "Cake Ki Taraf Chalein! 🎂",
    "Agla Safha! 🎂",
    "Mama Ke Naam Ek Khat 💕",
    "Dher Sara Pyar! 💙"
  ];
  const navItems = qsa(".nav-links a");
  const pageIds = pageSections.map((section) => section.id);
  pageSections.forEach((section, index) => {
    const controls = document.createElement("nav");
    controls.className = "page-controls";
    controls.setAttribute("aria-label", `${pageNames[index]} safhe ki navigation`);
    controls.innerHTML = `
      ${index > 0 ? `<a class="previous-button" href="#${pageIds[index - 1]}">← Pichla Safha</a>` : "<span></span>"}
      <span class="page-progress" aria-label="Safha ${index + 1} / ${pageSections.length}">${String(index + 1).padStart(2, "0")} <i></i> ${String(pageSections.length).padStart(2, "0")}</span>
      ${index < pageSections.length - 1
        ? `<a class="primary-button next-button" href="#${pageIds[index + 1]}">${pageButtons[index]}</a>`
        : `<button class="primary-button next-button" id="celebrateButton" type="button">${pageButtons[index]}</button>`}
    `;
    section.appendChild(controls);
  });

  const showPage = () => {
    const requestedId = window.location.hash.slice(1);
    const activeId = pageIds.includes(requestedId) ? requestedId : pageIds[0];
    if (lightbox.classList.contains("open")) closeLightbox();
    pageSections.forEach((section) => {
      const active = section.id === activeId;
      section.classList.toggle("active", active);
      section.setAttribute("aria-hidden", String(!active));
      if (active) section.scrollTop = 0;
    });
    navItems.forEach((link) => {
      const active = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    topbar.classList.add("scrolled");
    document.title = `Janam Din Mubarak ${babyName}! | ${pageNames[pageIds.indexOf(activeId)]}`;
  };
  if (!pageIds.includes(window.location.hash.slice(1))) {
    window.history.replaceState(null, "", `#${pageIds[0]}`);
  }
  window.addEventListener("hashchange", showPage);
  showPage();

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  qsa(".reveal").forEach((item) => revealObserver.observe(item));
  window.addEventListener("hashchange", () => {
    const activePage = qs(".page-screen.active");
    if (activePage) qsa(".reveal:not(.visible)", activePage).forEach((item) => item.classList.add("visible"));
  });

  const cake = qs("#cakeArt");
  const candleToggle = qs("#candleToggle");
  candleToggle.addEventListener("click", () => {
    const off = cake.classList.toggle("off");
    candleToggle.setAttribute("aria-pressed", String(!off));
    candleToggle.setAttribute("aria-label", off ? "Mombattiyan jala dein" : "Mombattiyan bujha dein");
  });

  const confettiLayer = qs("#confettiLayer");
  const createConfetti = () => {
    const colors = ["#17478f", "#86bdf1", "#dcb768", "#ffffff", "#2f78bd"];
    for (let i = 0; i < 90; i++) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty("--duration", `${2.6 + Math.random() * 2.2}s`);
      piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
      piece.style.animationDelay = `${Math.random() * .45}s`;
      confettiLayer.appendChild(piece);
      piece.addEventListener("animationend", () => piece.remove(), { once: true });
    }
  };
  qs("#wishButton").addEventListener("click", () => {
    cake.classList.remove("off");
    candleToggle.setAttribute("aria-pressed", "true");
    candleToggle.setAttribute("aria-label", "Mombattiyan bujha dein");
    const wishMessage = qs("#wishMessage");
    wishMessage.textContent = "Allah tumhari har pyari dua qabool kare! 💙";
    wishMessage.classList.add("show");
    createConfetti();
  });
  qs("#celebrateButton").addEventListener("click", createConfetti);

  const audio = qs("#birthdayAudio");
  const musicToggle = qs("#musicToggle");
  const volumeControl = qs("#volumeControl");
  if (config.audioFile) audio.src = config.audioFile;
  audio.volume = Number(volumeControl.value);
  volumeControl.addEventListener("input", () => { audio.volume = Number(volumeControl.value); });
  musicToggle.addEventListener("click", async () => {
    if (!audio.src) {
      musicToggle.setAttribute("aria-label", "config.js mein music file ka path dein");
      return;
    }
    try {
      if (audio.paused) {
        await audio.play();
        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Music pause karein");
      } else {
        audio.pause();
        musicToggle.classList.remove("playing");
        musicToggle.setAttribute("aria-pressed", "false");
        musicToggle.setAttribute("aria-label", "Music play karein");
      }
    } catch {
      musicToggle.setAttribute("aria-label", "Music abhi available nahi hai");
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) audio.pause();
  });
})();
