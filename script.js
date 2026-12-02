// =========================================================
// ZYFLIX — Interactive Teleportation, Kinetic Cards, Modal,
// Dual-Mode Cigarettes After Sex Soundtrack & Screen-Crack Dark Mode
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Smooth Teleportation for all internal anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", targetId);
      }
    });
  });

  // 2. Interactive 3D Cursor Tilt on Navigation Boxes & Media Cards
  const interactiveCards = document.querySelectorAll(".nav-box, .media-card");
  interactiveCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 10).toFixed(2);
      const rotateX = (-y * 10).toFixed(2);
      card.style.transform = `translateY(-12px) scale(1.045) perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 3. Interactive Spotlight Modal when clicking any Card or Info Trigger
  const modal = document.getElementById("cardModal");
  const modalDialog = modal ? modal.querySelector(".modal-dialog") : null;
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");

  const openModal = (card) => {
    if (!modal || !modalImg) return;
    const isTallInfographic = card.dataset.modalLayout === "tall";
    const isWideBoard = (card.classList.contains("btn-screen-info") || card.dataset.modalLayout === "wide") && !isTallInfographic;
    if (modalDialog) {
      modalDialog.classList.toggle("is-wide-modal", isWideBoard);
      modalDialog.classList.toggle("is-tall-modal", isTallInfographic);
      const imgWrap = modalDialog.querySelector(".modal-img-wrap");
      if (imgWrap) imgWrap.scrollTop = 0;
    }

    // Center movie/series/game/song posters, frame upper-center faces for portrait photos
    const cat = (card.dataset.category || "").toUpperCase();
    if (
      cat.includes("MOVIES") ||
      cat.includes("SERIES") ||
      cat.includes("GAMES") ||
      cat.includes("SONGS") ||
      cat.includes("CONTACT") ||
      cat.includes("GRADE") ||
      cat.includes("SHS") ||
      cat.includes("TRILOGY") ||
      cat.includes("BEHIND THE SCENES")
    ) {
      modalImg.style.objectPosition = "center center";
    } else {
      modalImg.style.objectPosition = "center 16%";
    }

    modalImg.src = card.dataset.img || "";
    modalImg.alt = card.dataset.title || "";
    if (modalCategory) modalCategory.textContent = card.dataset.category || "";
    if (modalTitle) modalTitle.textContent = card.dataset.title || "";
    if (modalSubtitle) modalSubtitle.textContent = card.dataset.subtitle || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".media-card, .media-card-trigger").forEach((card) => {
    card.addEventListener("click", () => openModal(card));
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalClose) modalClose.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // 4. Floating Back-to-Top Teleport Button Visibility
  const backToTop = document.getElementById("backToTop");
  window.addEventListener(
    "scroll",
    () => {
      if (!backToTop) return;
      if (window.scrollY > 360) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    },
    { passive: true }
  );

  // 5. Dual-Mode Soundtrack (Light Mode vs. Dark Mode — Smooth Fade & Seamless Crossfade Loop)
  const lightTrack = {
    title: "DISCONNECTED",
    artist: "5 SECONDS OF SUMMER",
    src: "assets/disconnected.aac"
  };

  const darkTrack = {
    title: "WITHOUT YOU",
    artist: "DAVID GUETTA FT. USHER",
    src: "assets/without-you.mp3"
  };

  let activeTrack = lightTrack;

  const toggleBtn = document.getElementById("umaasaToggle");
  const toggleText = document.getElementById("musicToggleText");
  const trackTitleEl = document.getElementById("trackTitle");
  const trackArtistEl = document.getElementById("trackArtist");
  const trackInfoBox = document.getElementById("trackInfoBox");
  const audioA = document.getElementById("bgMusicA");
  const audioB = document.getElementById("bgMusicB");

  let isPlaying = false;
  let isCrossfading = false;
  let activeAudio = audioA;
  let standbyAudio = audioB;
  let fadeTimer = null;

  const FADE_DURATION_MS = 2200; // 2.2-second smooth crossfade between modes & loops
  const AUTO_CROSSFADE_LEAD_SEC = 3.2; // Start seamless crossfade loop 3.2s before track ends

  const updateTrackUI = (trackObj, animate = true) => {
    if (!trackObj) return;
    if (animate && trackInfoBox) {
      trackInfoBox.classList.add("is-switching");
      setTimeout(() => {
        if (trackTitleEl) trackTitleEl.textContent = trackObj.title;
        if (trackArtistEl) trackArtistEl.textContent = trackObj.artist;
        trackInfoBox.classList.remove("is-switching");
      }, 160);
    } else {
      if (trackTitleEl) trackTitleEl.textContent = trackObj.title;
      if (trackArtistEl) trackArtistEl.textContent = trackObj.artist;
    }
  };

  const updateToggleStateUI = (playing) => {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle("is-on", playing);
    toggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    if (toggleText) toggleText.textContent = playing ? "ON" : "OFF";
  };

  const clearFadeTimer = () => {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  };

  const rampVolume = (audioEl, fromVol, toVol, durationMs, onComplete) => {
    clearFadeTimer();
    const steps = 24;
    const stepTime = Math.max(20, Math.floor(durationMs / steps));
    let currentStep = 0;
    audioEl.volume = Math.max(0, Math.min(1, fromVol));

    fadeTimer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const nextVol = fromVol + (toVol - fromVol) * progress;
      audioEl.volume = Math.max(0, Math.min(1, nextVol));

      if (currentStep >= steps) {
        clearFadeTimer();
        audioEl.volume = Math.max(0, Math.min(1, toVol));
        if (onComplete) onComplete();
      }
    }, stepTime);
  };

  const transitionToTrack = (trackObj) => {
    if (!activeAudio || !standbyAudio || !trackObj) return;
    activeTrack = trackObj;
    updateTrackUI(activeTrack, true);

    if (!isPlaying) {
      activeAudio.src = activeTrack.src;
      activeAudio.load();
      return;
    }

    isCrossfading = true;
    clearFadeTimer();

    const outgoing = activeAudio;
    const incoming = standbyAudio;
    const targetSrc = activeTrack.src;

    // If outgoing is paused, play directly on activeAudio to preserve browser user-gesture permission
    if (outgoing.paused) {
      outgoing.src = targetSrc;
      outgoing.currentTime = 0;
      outgoing.volume = 0;
      outgoing
        .play()
        .then(() => {
          updateToggleStateUI(true);
          rampVolume(outgoing, 0, 1, 1200, () => {
            isCrossfading = false;
          });
        })
        .catch((err) => {
          console.warn("Direct playback error:", err);
          isCrossfading = false;
          isPlaying = false;
          updateToggleStateUI(false);
        });
      return;
    }

    incoming.src = targetSrc;
    incoming.currentTime = 0;
    incoming.volume = 0;

    const startOutVol = outgoing.volume || 1;

    incoming
      .play()
      .then(() => {
        updateToggleStateUI(true);
        const steps = 28;
        const stepTime = Math.max(25, Math.floor(FADE_DURATION_MS / steps));
        let step = 0;

        fadeTimer = setInterval(() => {
          step++;
          const progress = step / steps;
          incoming.volume = Math.max(0, Math.min(1, progress));
          if (!outgoing.paused) {
            outgoing.volume = Math.max(0, Math.min(1, startOutVol * (1 - progress)));
          }

          if (step >= steps) {
            clearFadeTimer();
            outgoing.pause();
            outgoing.currentTime = 0;
            incoming.volume = 1;
            activeAudio = incoming;
            standbyAudio = outgoing;
            isCrossfading = false;
          }
        }, stepTime);
      })
      .catch(() => {
        // Fallback: if standbyAudio was not yet unlocked by browser, reuse outgoing element seamlessly
        clearFadeTimer();
        outgoing.pause();
        outgoing.src = targetSrc;
        outgoing.currentTime = 0;
        outgoing.volume = 0;
        outgoing
          .play()
          .then(() => {
            updateToggleStateUI(true);
            rampVolume(outgoing, 0, 1, 1100, () => {
              isCrossfading = false;
            });
          })
          .catch((err2) => {
            console.warn("Fallback playback error:", err2);
            isCrossfading = false;
          });
      });
  };

  if (toggleBtn && audioA && audioB) {
    const handleTimeUpdate = (e) => {
      const el = e.target;
      if (el !== activeAudio || !isPlaying || isCrossfading) return;
      if (
        el.duration &&
        isFinite(el.duration) &&
        el.duration > 10 &&
        el.duration - el.currentTime <= AUTO_CROSSFADE_LEAD_SEC
      ) {
        // Seamlessly crossfade-loop the current mode's song
        transitionToTrack(activeTrack);
      }
    };

    const handleTrackEnded = (e) => {
      const el = e.target;
      if (el !== activeAudio || !isPlaying || isCrossfading) return;
      transitionToTrack(activeTrack);
    };

    [audioA, audioB].forEach((aud) => {
      aud.addEventListener("timeupdate", handleTimeUpdate);
      aud.addEventListener("ended", handleTrackEnded);
    });

    toggleBtn.addEventListener("click", () => {
      if (standbyAudio && standbyAudio.paused && !standbyAudio.getAttribute("src")) {
        standbyAudio.volume = 0;
      }

      if (!isPlaying) {
        isPlaying = true;
        isCrossfading = false;
        if (!activeAudio.getAttribute("src")) {
          activeAudio.src = activeTrack.src;
        }
        activeAudio.volume = 0;
        activeAudio
          .play()
          .then(() => {
            updateToggleStateUI(true);
            rampVolume(activeAudio, 0, 1, 900);
          })
          .catch((err) => {
            console.warn("Audio playback blocked:", err);
            isPlaying = false;
            updateToggleStateUI(false);
          });
      } else {
        isPlaying = false;
        isCrossfading = false;
        updateToggleStateUI(false);
        standbyAudio.pause();
        const startVol = activeAudio.volume || 1;
        rampVolume(activeAudio, startVol, 0, 650, () => {
          activeAudio.pause();
        });
      }
    });

    updateTrackUI(lightTrack, false);
  }

  // 6. Activities "Remind Me" Interactive Buttons (Shelf Save & Acting Masterclass)
  document.querySelectorAll(".btn-remind-me").forEach((btn) => {
    btn.addEventListener("click", () => {
      const active = btn.classList.toggle("is-reminded");
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      const labelEl = btn.querySelector(".remind-me-text") || btn.querySelector("span");
      if (labelEl) {
        labelEl.textContent = active ? "Reminder Set ✓" : "Remind Me";
      }
    });
  });

  // 7. Copy Contact Handle/Email to Clipboard on Contact Card Click
  document.querySelectorAll(".contact-wide-card").forEach((card) => {
    card.addEventListener("click", () => {
      const copyVal = card.dataset.copy;
      if (copyVal && navigator.clipboard) {
        navigator.clipboard.writeText(copyVal).catch(() => {});
      }
    });
  });

  // 8. Circular Crescent Moon Dark Mode Toggle with
  //    Screen Malfunction -> Overheat -> Explosion Transition
  //    & Synchronous User-Gesture Audio Switch
  const darkModeBtn = document.getElementById("darkModeToggle");
  const malfunctionOverlay = document.getElementById("malfunctionOverlay");
  const malfunctionCanvas = document.getElementById("malfunctionCanvas");
  const thermalTag = document.getElementById("thermalTag");
  const thermalTemp = document.getElementById("thermalTemp");
  const thermalReadout = document.getElementById("thermalReadout");
  const heroBgImg = document.getElementById("heroBgImg");
  const themeBgImgs = document.querySelectorAll(".theme-bg-img");
  const navBoxImgs = document.querySelectorAll(".nav-box-img");
  const aboutLightContent = document.getElementById("aboutLightContent");
  const aboutDarkContent = document.getElementById("aboutDarkContent");

  let isDarkMode = false;
  let isTransitioningMode = false;
  let fxAnimFrameId = null;

  const applyVisualModeState = (darkActive) => {
    document.body.classList.toggle("dark-mode", darkActive);

    if (darkModeBtn) {
      darkModeBtn.classList.toggle("is-on", darkActive);
      darkModeBtn.setAttribute("aria-pressed", darkActive ? "true" : "false");
    }

    // 1. Swap Homepage Background Picture & Ambient Section Backdrops
    if (heroBgImg) {
      heroBgImg.src = darkActive
        ? heroBgImg.dataset.darkSrc || "assets/hero-dark-ame.jpg"
        : heroBgImg.dataset.lightSrc || "assets/hero-ruki-gazette.jpg";
    }
    themeBgImgs.forEach((img) => {
      img.src = darkActive
        ? img.dataset.darkSrc || "assets/hero-dark-ame.jpg"
        : img.dataset.lightSrc || "assets/hero-ruki-gazette.jpg";
    });

    // 2. Swap the 5 Homepage Navigation Box Pictures
    navBoxImgs.forEach((img) => {
      img.src = darkActive
        ? img.dataset.darkSrc || img.src
        : img.dataset.lightSrc || img.src;
    });

    // 3. Swap About Me Rows Between Light Mode and Dark Mode
    if (aboutLightContent && aboutDarkContent) {
      if (darkActive) {
        aboutLightContent.classList.add("is-hidden");
        aboutLightContent.setAttribute("aria-hidden", "true");
        aboutDarkContent.classList.remove("is-hidden");
        aboutDarkContent.setAttribute("aria-hidden", "false");
      } else {
        aboutDarkContent.classList.add("is-hidden");
        aboutDarkContent.setAttribute("aria-hidden", "true");
        aboutLightContent.classList.remove("is-hidden");
        aboutLightContent.setAttribute("aria-hidden", "false");
      }
    }
  };

  // Real-Time 60fps Canvas Glitch Bars, Overheat Arcs & Explosion Particle Burst
  const runMalfunctionExplosionFX = (targetDark) => {
    if (!malfunctionCanvas) return;
    if (fxAnimFrameId) {
      cancelAnimationFrame(fxAnimFrameId);
      fxAnimFrameId = null;
    }

    const ctx = malfunctionCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    malfunctionCanvas.width = Math.floor(width * dpr);
    malfunctionCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Exact Light Mode (Pine-Teal & Bronze) and Dark Mode (Midnight-Violet & Neon Purple) Palettes
    const palette = targetDark
      ? {
          glitchColors: ["#5ea39b", "#7cc2b9", "#a855f7", "#c084fc", "#e879f9", "#ffffff"],
          sparkColors: ["#ffffff", "#f5d0fe", "#e879f9", "#c084fc", "#a855f7", "#7e22ce"],
          arcColor: "rgba(232, 121, 249, 0.85)"
        }
      : {
          glitchColors: ["#a855f7", "#c084fc", "#5ea39b", "#7cc2b9", "#c2a278", "#ffffff"],
          sparkColors: ["#ffffff", "#ddeae8", "#7cc2b9", "#5ea39b", "#c2a278", "#1e4543"],
          arcColor: "rgba(124, 194, 185, 0.88)"
        };

    const cx = width * 0.5;
    const cy = height * 0.5;
    const startTime = performance.now();
    const EXPLODE_MS = 700;
    const TOTAL_MS = 1480;
    let exploded = false;
    const particles = [];

    const spawnExplosionParticles = () => {
      const count = 110;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 6 + Math.random() * 22;
        const isShard = Math.random() < 0.35;
        particles.push({
          x: cx + (Math.random() - 0.5) * 16,
          y: cy + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: isShard ? 3 + Math.random() * 7 : 2 + Math.random() * 4.5,
          isShard,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.35,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.02,
          color: palette.sparkColors[Math.floor(Math.random() * palette.sparkColors.length)]
        });
      }
    };

    const drawFrame = (now) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      // Update Reflection-style transition box text cleanly
      if (thermalTag && thermalReadout) {
        const modeName = targetDark ? "Dark Mode" : "Light Mode";
        if (elapsed < 340) {
          const temp = Math.floor(72 + (elapsed / 340) * 34);
          if (thermalTag.textContent !== "DISPLAY MALFUNCTION") {
            thermalTag.textContent = "DISPLAY MALFUNCTION";
            thermalReadout.innerHTML = "Screen glitching &mdash; <strong>overheating</strong>...";
          }
          if (thermalTemp) thermalTemp.textContent = `${temp}°C`;
        } else if (elapsed < EXPLODE_MS) {
          const temp = Math.floor(106 + ((elapsed - 340) / (EXPLODE_MS - 340)) * 124);
          if (thermalTag.textContent !== "OVERHEATING") {
            thermalTag.textContent = "OVERHEATING";
            thermalReadout.innerHTML = `Switching over to <strong>${modeName}</strong>...`;
          }
          if (thermalTemp) thermalTemp.textContent = `${temp}°C`;
        }
      }

      // PHASE 1 & 2 (0ms - 700ms): Digital Glitch Blocks, Static Interference & Overheating Electric Arcs
      if (elapsed < EXPLODE_MS) {
        const intensity = Math.min(1, elapsed / EXPLODE_MS);
        const barCount = Math.floor(6 + intensity * 22);

        for (let i = 0; i < barCount; i++) {
          const bw = 40 + Math.random() * (width * 0.45);
          const bh = 2 + Math.random() * (6 + intensity * 14);
          const bx = Math.random() * width - bw * 0.3;
          const by = Math.random() * height;
          ctx.fillStyle = palette.glitchColors[Math.floor(Math.random() * palette.glitchColors.length)];
          ctx.globalAlpha = 0.12 + Math.random() * (0.35 + intensity * 0.3);
          ctx.fillRect(bx, by, bw, bh);
        }

        // Overheat electric plasma arcs crackling toward the center core (after 280ms)
        if (elapsed > 280) {
          const arcIntensity = (elapsed - 280) / (EXPLODE_MS - 280);
          const arcCount = Math.floor(4 + arcIntensity * 10);
          ctx.globalAlpha = 0.55 + arcIntensity * 0.4;
          ctx.strokeStyle = palette.arcColor;
          ctx.lineWidth = 1.6 + arcIntensity * 2;
          ctx.shadowBlur = 16;
          ctx.shadowColor = palette.arcColor;

          for (let a = 0; a < arcCount; a++) {
            const ang = Math.random() * Math.PI * 2;
            const maxR = Math.min(width, height) * (0.12 + arcIntensity * 0.36);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            const segs = 5;
            for (let s = 1; s <= segs; s++) {
              const r = (maxR * s) / segs;
              const jitter = (Math.random() - 0.5) * 34 * arcIntensity;
              const px = cx + Math.cos(ang) * r + jitter;
              const py = cy + Math.sin(ang) * r + jitter;
              ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = 1;
      }

      // PHASE 3 (700ms - 1480ms): Explosion Sparks, Plasma Embers & Flying Shards
      if (elapsed >= EXPLODE_MS) {
        if (!exploded) {
          exploded = true;
          spawnExplosionParticles();
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.945;
          p.vy *= 0.945;
          p.vy += 0.08;
          p.rot += p.vrot;
          p.alpha = Math.max(0, p.alpha - p.decay);

          if (p.alpha <= 0.01) continue;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 14;
          ctx.shadowColor = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);

          if (p.isShard) {
            ctx.fillRect(-p.size, -p.size * 0.35, p.size * 2, p.size * 0.7);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (elapsed < TOTAL_MS) {
        fxAnimFrameId = requestAnimationFrame(drawFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
        fxAnimFrameId = null;
      }
    };

    fxAnimFrameId = requestAnimationFrame(drawFrame);
  };

  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
      if (isTransitioningMode) return;
      isTransitioningMode = true;
      const targetMode = !isDarkMode;

      // Switch track & start playback SYNCHRONOUSLY inside click gesture so browsers allow autoplay
      const nextTrack = targetMode ? darkTrack : lightTrack;
      isPlaying = true;
      updateToggleStateUI(true);
      transitionToTrack(nextTrack);

      // Trigger Malfunction -> Overheat -> Explosion Overlay & Page Shake
      if (malfunctionOverlay) {
        malfunctionOverlay.classList.remove("is-active", "to-dark", "to-light");
        malfunctionOverlay.classList.add(targetMode ? "to-dark" : "to-light");
        void malfunctionOverlay.offsetWidth;
        malfunctionOverlay.classList.add("is-active");
      }

      document.body.classList.remove("is-malfunctioning");
      void document.body.offsetWidth;
      document.body.classList.add("is-malfunctioning");

      if (thermalTag) thermalTag.textContent = "DISPLAY MALFUNCTION";
      if (thermalTemp) thermalTemp.textContent = "72°C";
      if (thermalReadout) {
        thermalReadout.innerHTML = "Screen glitching &mdash; <strong>overheating</strong>...";
      }
      runMalfunctionExplosionFX(targetMode);

      // Swap visual theme, homepage background, 5 nav boxes, and About Me rows right at explosion flash peak
      setTimeout(() => {
        isDarkMode = targetMode;
        applyVisualModeState(isDarkMode);
      }, 720);

      setTimeout(() => {
        if (malfunctionOverlay) {
          malfunctionOverlay.classList.remove("is-active", "to-dark", "to-light");
        }
        document.body.classList.remove("is-malfunctioning");
        isTransitioningMode = false;
      }, 1500);
    });
  }
});
