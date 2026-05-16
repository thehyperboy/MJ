const scenes = [...document.querySelectorAll("[data-scene]")];
const dotsContainer = document.querySelector(".scene-dots");
const progressFill = document.querySelector(".progress-fill");
const hero = document.querySelector("[data-hero]");
const currentPage = document.body.dataset.page;

document.querySelectorAll("[data-nav]").forEach((link) => {
  link.classList.toggle("is-current", link.dataset.nav === currentPage);
});

if (dotsContainer && scenes.length) {
  scenes.forEach((scene, index) => {
    const dot = document.createElement("button");
    dot.className = "scene-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Jump to story movement ${index + 1}`);
    dot.addEventListener("click", () => {
      scene.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    dotsContainer.appendChild(dot);
  });

  const dots = [...document.querySelectorAll(".scene-dot")];

  const setActiveScene = (activeScene) => {
    scenes.forEach((scene, index) => {
      const isActive = scene === activeScene;
      scene.classList.toggle("is-active", isActive);
      dots[index].classList.toggle("is-active", isActive);
      dots[index].setAttribute("aria-current", isActive ? "true" : "false");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActiveScene(visible.target);
      }
    },
    {
      root: null,
      threshold: [0.28, 0.45, 0.62, 0.78],
    }
  );

  scenes.forEach((scene) => observer.observe(scene));
  setActiveScene(scenes[0]);
}

const updateProgress = () => {
  if (!progressFill) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressFill.style.width = `${Math.min(progress, 100)}%`;
};

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

if (hero) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    hero.style.setProperty("--hero-x", `${x}%`);
    hero.style.setProperty("--hero-y", `${y}%`);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

document.querySelectorAll("[data-expand-card]").forEach((card) => {
  const toggleCard = () => card.classList.toggle("is-expanded");

  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard();
    }
  });
});

const albumVideos = {
  offthewall: {
    title: "Off the Wall era",
    note: "The adult solo breakthrough: disco, funk, soul, and a new visual confidence.",
    videos: [
      {
        title: "Don't Stop 'Til You Get Enough",
        meta: "Official video",
        id: "yURRmWtbTbo",
      },
      {
        title: "Rock With You",
        meta: "Official video",
        id: "5X-Mrc2l1d0",
      },
    ],
  },
  thriller: {
    title: "Thriller era",
    note: "The album that made music videos feel like global cinema.",
    videos: [
      {
        title: "Billie Jean",
        meta: "Official video",
        id: "Zi_XLOBDo_Y",
      },
      {
        title: "Beat It",
        meta: "Official 4K video",
        id: "oRdxUFDoQe0",
      },
      {
        title: "Thriller",
        meta: "Official 4K video",
        id: "sOnqjkJTMaA",
      },
    ],
  },
  bad: {
    title: "Bad era",
    note: "Sharper styling, bigger tours, and some of his most iconic choreography.",
    videos: [
      {
        title: "Bad",
        meta: "Official video",
        id: "dsUXAEzaC3Q",
      },
      {
        title: "Smooth Criminal",
        meta: "Official video",
        id: "h_D3VFfhvs4",
      },
    ],
  },
  dangerous: {
    title: "Dangerous era",
    note: "Large-scale short films, social themes, and a new 1990s visual language.",
    videos: [
      {
        title: "Black or White",
        meta: "Official video",
        id: "F2AitTPI5U0",
      },
      {
        title: "Remember the Time",
        meta: "Official video",
        id: "LeiFF0gvqcc",
      },
    ],
  },
  history: {
    title: "HIStory era",
    note: "A personal, confrontational, and socially conscious era after years of intense public scrutiny.",
    videos: [
      {
        title: "Scream",
        meta: "Official video",
        id: "0P4A1K4lXDo",
      },
      {
        title: "Earth Song",
        meta: "Official video",
        id: "XAi3VTSdTxU",
      },
      {
        title: "They Don't Care About Us",
        meta: "Brazil version, official video",
        id: "QNJL6nfu__Q",
      },
      {
        title: "You Are Not Alone",
        meta: "Official video",
        id: "pAyKJAtDNCw",
      },
    ],
  },
  blood: {
    title: "Blood on the Dance Floor era",
    note: "A darker dance-remix era tied to horror, clubs, and the Ghosts short-film world.",
    videos: [
      {
        title: "Blood on the Dance Floor",
        meta: "Official video",
        id: "c3_NntYhzV4",
      },
      {
        title: "Ghosts",
        meta: "Official shortened video",
        id: "Xh9Cp4rd7mI",
      },
    ],
  },
  invincible: {
    title: "Invincible era",
    note: "The final studio album released during Michael's lifetime, with a polished early-2000s sound.",
    videos: [
      {
        title: "You Rock My World",
        meta: "Official video",
        id: "1-7ABIM2qjU",
      },
    ],
  },
  michael: {
    title: "Michael era",
    note: "A posthumous release built from previously unreleased recordings and archival material.",
    videos: [
      {
        title: "Hold My Hand",
        meta: "Official video",
        id: "-oCCnxBos10",
      },
    ],
  },
  xscape: {
    title: "Xscape era",
    note: "Archival vocals reworked into a modern posthumous album release.",
    videos: [
      {
        title: "Love Never Felt So Good",
        meta: "Official video",
        id: "oG08ukJPtR8",
      },
      {
        title: "A Place With No Name",
        meta: "Official video",
        id: "YlJvMU-5NyA",
      },
    ],
  },
};

const modal = document.createElement("div");
modal.className = "video-modal";
modal.setAttribute("role", "dialog");
modal.setAttribute("aria-modal", "true");
modal.setAttribute("aria-label", "Michael Jackson video player");
modal.innerHTML = `
  <div class="video-dialog">
    <div class="video-frame" data-video-frame></div>
    <aside class="video-side">
      <header>
        <div>
          <p class="eyebrow">Video reel</p>
          <h2 data-video-title></h2>
          <p data-video-note></p>
        </div>
        <button class="video-close" type="button" aria-label="Close video">x</button>
      </header>
      <div class="video-list" data-video-list></div>
    </aside>
  </div>
`;
document.body.appendChild(modal);

const frame = modal.querySelector("[data-video-frame]");
const title = modal.querySelector("[data-video-title]");
const note = modal.querySelector("[data-video-note]");
const list = modal.querySelector("[data-video-list]");
const closeButton = modal.querySelector(".video-close");

const setVideo = (video, button) => {
  frame.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0"
      title="${video.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen
    ></iframe>
  `;
  list.querySelectorAll(".video-option").forEach((item) => item.classList.remove("is-active"));
  if (button) button.classList.add("is-active");
};

const openVideoModal = (albumKey) => {
  const album = albumVideos[albumKey];
  if (!album) return;

  title.textContent = album.title;
  note.textContent = album.note;
  list.innerHTML = "";

  album.videos.forEach((video, index) => {
    const button = document.createElement("button");
    button.className = "video-option";
    button.type = "button";
    button.innerHTML = `${video.title}<span>${video.meta}</span>`;
    button.addEventListener("click", () => setVideo(video, button));
    list.appendChild(button);
    if (index === 0) setVideo(video, button);
  });

  modal.classList.add("is-open");
  closeButton.focus();
};

const closeVideoModal = () => {
  modal.classList.remove("is-open");
  frame.innerHTML = "";
};

document.querySelectorAll("[data-album]").forEach((button) => {
  button.addEventListener("click", () => openVideoModal(button.dataset.album));
});

document.querySelectorAll("[data-album-card]").forEach((card) => {
  const openCard = () => openVideoModal(card.dataset.albumCard);
  card.addEventListener("click", openCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCard();
    }
  });
});

closeButton.addEventListener("click", closeVideoModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeVideoModal();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeVideoModal();
  }
});
