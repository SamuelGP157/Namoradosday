/* =========================================================================
   SCRIPT.JS - Lógica Interativa Especial (Ana Julia & Samuel)
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {

  // 1. LOADING SCREEN
  const loadingScreen = document.getElementById("loading-screen");
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add("opacity-0");
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 1000);
    }, 2200);
  }

  // 2. SCROLL PROGRESS
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const percentage = (window.scrollY / totalScroll) * 100;
      scrollProgress.style.width = `${percentage}%`;
    }
  });

  // 3. CURSOR PERSONALIZADO
  const dot = document.getElementById("cursor-dot");
  const circle = document.getElementById("cursor-circle");
  let mouseX = 0, mouseY = 0;
  let circleX = 0, circleY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    }
  });

  function updateCirclePosition() {
    const ease = 0.15;
    circleX += (mouseX - circleX) * ease;
    circleY += (mouseY - circleY) * ease;
    if (circle) {
      circle.style.left = `${circleX}px`;
      circle.style.top = `${circleY}px`;
    }
    requestAnimationFrame(updateCirclePosition);
  }
  updateCirclePosition();

  const updateInteractiveCursor = () => {
    const interactives = document.querySelectorAll("a, button, .interactive, .envelope-wrapper, .tilt-card, .timeline-card, .gallery-card");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-active"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-active"));
    });
  };
  updateInteractiveCursor();

  // 4. CANVAS DE PARTÍCULAS (Corações)
  const canvas = document.getElementById("particle-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const particles = [];
    const clickParticles = [];

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    class HeartParticle {
      constructor() { this.reset(); this.y = Math.random() * height; }
      reset() {
        this.x = Math.random() * width;
        this.y = height + 20;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 0.6 + 0.2;
        this.amplitude = Math.random() * 1.5 + 0.5;
        this.frequency = Math.random() * 0.01 + 0.005;
        this.opacity = Math.random() * 0.3 + 0.05;
        this.angle = Math.random() * Math.PI * 2;
      }
      update() {
        this.y -= this.speedY;
        this.angle += this.frequency;
        this.x += Math.sin(this.angle) * this.amplitude;
        if (this.y < -20) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = "#ff2d7d";
        ctx.beginPath();
        const x = this.x, y = this.y, size = this.size;
        ctx.moveTo(x, y + size / 4);
        ctx.quadraticCurveTo(x, y, x - size / 2, y);
        ctx.quadraticCurveTo(x - size, y, x - size, y + size / 2);
        ctx.quadraticCurveTo(x - size, y + size * 0.9, x, y + size * 1.3);
        ctx.quadraticCurveTo(x + size, y + size * 0.9, x + size, y + size / 2);
        ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
        ctx.quadraticCurveTo(x, y, x, y + size / 4);
        ctx.fill();
        ctx.restore();
      }
    }

    class ClickBurstHeart {
      constructor(x, y) {
        this.x = x; this.y = y;
        this.size = Math.random() * 10 + 6;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - Math.random() * 1;
        this.opacity = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.color = '#ff2d7d';
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        this.vy += 0.03; this.opacity -= this.decay;
      }
      draw() {
        if (this.opacity <= 0) return;
        ctx.save(); ctx.globalAlpha = this.opacity; ctx.fillStyle = this.color;
        ctx.beginPath();
        const x = this.x, y = this.y, size = this.size;
        ctx.moveTo(x, y + size / 4);
        ctx.quadraticCurveTo(x, y, x - size / 2, y);
        ctx.quadraticCurveTo(x - size, y, x - size, y + size / 2);
        ctx.quadraticCurveTo(x - size, y + size * 0.9, x, y + size * 1.3);
        ctx.quadraticCurveTo(x + size, y + size * 0.9, x + size, y + size / 2);
        ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
        ctx.quadraticCurveTo(x, y, x, y + size / 4);
        ctx.fill(); ctx.restore();
      }
    }

    for (let i = 0; i < 45; i++) particles.push(new HeartParticle());

    window.addEventListener("click", (e) => {
      for (let i = 0; i < 12; i++) clickParticles.push(new ClickBurstHeart(e.clientX, e.clientY));
    });

    function render() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = clickParticles.length - 1; i >= 0; i--) {
        clickParticles[i].update(); clickParticles[i].draw();
        if (clickParticles[i].opacity <= 0) clickParticles.splice(i, 1);
      }
      requestAnimationFrame(render);
    }
    render();
  }

  // 5. CONTADOR (08/09/2025)
  const startDate = new Date("2025-09-08T00:00:00");
  const dSpan = document.getElementById("counter-days");
  const hSpan = document.getElementById("counter-hours");
  const mSpan = document.getElementById("counter-minutes");
  const sSpan = document.getElementById("counter-seconds");

  function updateCounter() {
    const now = new Date();
    const diff = now.getTime() - startDate.getTime();
    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      if (dSpan) dSpan.innerText = days;
      if (hSpan) hSpan.innerText = String(hours).padStart(2, '0');
      if (mSpan) mSpan.innerText = String(minutes).padStart(2, '0');
      if (sSpan) sSpan.innerText = String(seconds).padStart(2, '0');
    }
  }
  updateCounter();
  setInterval(updateCounter, 1000);

  // 6. ROLAGEM SUAVE
  const heroBtn = document.getElementById("hero-cta-btn");
  const scrollIndicator = document.getElementById("scroll-indicator-btn");
  const scrollTarget = document.getElementById("nossa-historia");
  const performScroll = () => { if (scrollTarget) scrollTarget.scrollIntoView({ behavior: "smooth" }); };
  if (heroBtn) heroBtn.addEventListener("click", performScroll);
  if (scrollIndicator) scrollIndicator.addEventListener("click", performScroll);

  // 7. LIGHTBOX (Fotos da Galeria e Timeline)
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");

  function openLightbox(imgSrc, title, desc) {
    if (lightboxImg) lightboxImg.src = imgSrc;
    if (lightboxTitle) lightboxTitle.innerText = title;
    if (lightboxDesc) lightboxDesc.innerText = desc;
    if (lightboxModal) {
      lightboxModal.classList.remove("hidden");
      lightboxModal.classList.add("flex");
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.add("hidden");
      lightboxModal.classList.remove("flex");
    }
  }

  // Eventos para Galeria
  document.querySelectorAll(".gallery-card").forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.getAttribute("data-title");
      const desc = card.getAttribute("data-desc");
      if (img) openLightbox(img.src, title, desc);
    });
  });

  // Eventos para Timeline
  document.querySelectorAll(".timeline-card").forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.getAttribute("data-title");
      const desc = card.getAttribute("data-desc");
      if (img) openLightbox(img.src, title, desc);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  // 8. MODAL CARTINHA
  const letterModal = document.getElementById("letter-modal");
  const letterClose = document.getElementById("letter-close");
  const letterTitle = document.getElementById("letter-title");
  const letterBody = document.getElementById("letter-body");

  const lettersData = {
    1: {
      subject: "Para o amor da minha vida",
      body: "Ana Julia, meu amor,\n\nAmor, você se tornou um dos meus maiores pilares de alegria, quero levar voce pra vida toda e sempre cuidar de você da melhor maneira possível. Conseguir te alegrar em todos os momentos de tristeza e desfrutar do seu lado de todos os momentos de felicidade, obrigado por ser minha parceira, amiga, conselheira, compreensiva e muuuuito linda em todos os sentidos\n\nVocê é maravilhosa e eu te amo demais!"
    }
  };

  document.querySelectorAll(".envelope-wrapper").forEach(card => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-letter");
      const data = lettersData[id];
      if (data) {
        if (letterTitle) letterTitle.innerText = data.subject;
        if (letterBody) letterBody.innerText = data.body;
        if (letterModal) {
          letterModal.classList.remove("hidden");
          letterModal.classList.add("flex");
        }
      }
    });
  });

  if (letterClose) {
    letterClose.addEventListener("click", () => {
      if (letterModal) {
        letterModal.classList.add("hidden");
        letterModal.classList.remove("flex");
      }
    });
  }

  // Fechar modais ao clicar fora
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      closeLightbox();
      if (letterModal) {
        letterModal.classList.add("hidden");
        letterModal.classList.remove("flex");
      }
    }
  });
});
