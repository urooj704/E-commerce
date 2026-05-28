// =============================================
// MAISON — Animations (scroll-driven)
// =============================================

// ── BURGER SECTION (Real Photo + Scroll Zoom) ──
function initBurger() {
  const sec  = document.getElementById('burger-sec');
  const img  = document.getElementById('burgerImg');
  const fill = document.getElementById('bProg');
  const hl   = document.getElementById('burgerHL');
  if (!sec || !img) return;

  // Highlight regions to zoom into (as % of image)
  const ZONES = [
    { top:'15%', left:'20%', width:'60%', height:'30%', label:'Sesame Bun'       },
    { top:'35%', left:'15%', width:'70%', height:'20%', label:'Fresh Lettuce'    },
    { top:'50%', left:'18%', width:'65%', height:'15%', label:'Wagyu Patty'      },
    { top:'65%', left:'20%', width:'60%', height:'20%', label:'Aged Cheddar'     },
    { top:'75%', left:'15%', width:'70%', height:'22%', label:'Brioche Bun'      },
  ];

  let activeZone = -1;

  function update() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - window.innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / total));

    fill.style.height = (p * 100) + '%';

    // Scroll speed: cover all zones from 0.1 to 0.9 of scroll
    const zoomed = (p - 0.1) / 0.8;
    const zoneIdx = Math.min(Math.floor(zoomed * ZONES.length), ZONES.length - 1);

    // Parallax zoom on image with 3D tilt
    const scale = 1 + p * 0.45;
    const tx = -p * 6;
    const rotateY = p * -12;
    img.style.transform = `perspective(1000px) scale(${scale}) translateX(${tx}%) rotateY(${rotateY}deg)`;

    // Highlight zone
    if (zoomed > 0 && zoomed < 1 && zoneIdx !== activeZone) {
      activeZone = zoneIdx;
      const z = ZONES[zoneIdx];
      hl.style.top    = z.top;
      hl.style.left   = z.left;
      hl.style.width  = z.width;
      hl.style.height = z.height;
      hl.classList.add('show');
      const lbl = document.getElementById('burgerZoneLabel');
      if (lbl) lbl.textContent = z.label;
    } else if (zoomed <= 0 || zoomed >= 1) {
      hl.classList.remove('show');
      activeZone = -1;
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ── FOOD SLIDE (scroll-driven, faster) ──
function initFoodSlide() {
  const sec   = document.getElementById('food-sec');
  const right = document.getElementById('fRight');
  const dots  = document.getElementById('fDots');
  const numEl = document.getElementById('fNum');
  const desc  = document.getElementById('fDesc');
  if (!sec || !right) return;

  const FOODS = window.FOOD_DATA || [];
  let cur = -1;

  // Build cards and dots
  FOODS.forEach((f, i) => {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.id = 'fc' + i;
    card.innerHTML = `
      <img src="${window['IMG_' + f.img.toUpperCase()]}" alt="${f.name}"/>
      <div class="food-card-info">
        <div class="fci-cat">${f.cat}</div>
        <div class="fci-name">${f.name}</div>
        <div class="fci-price">${f.price}</div>
      </div>`;
    right.appendChild(card);

    const dot = document.createElement('div');
    dot.className = 'f-dot';
    dot.id = 'fd' + i;
    dots.appendChild(dot);
  });

  function show(idx) {
    if (idx === cur) return;
    if (cur >= 0) {
      document.getElementById('fc' + cur)?.classList.remove('active');
      document.getElementById('fc' + cur)?.classList.add('exit');
      document.getElementById('fd' + cur)?.classList.remove('on');
      const old = cur;
      setTimeout(() => document.getElementById('fc' + old)?.classList.remove('exit'), 600);
    }
    cur = idx;
    document.getElementById('fc' + idx)?.classList.add('active');
    document.getElementById('fd' + idx)?.classList.add('on');
    if (numEl) numEl.textContent = String(idx + 1).padStart(2, '0');
    if (desc) {
      desc.style.opacity = '0';
      setTimeout(() => { desc.textContent = FOODS[idx].desc; desc.style.opacity = '1'; }, 200);
    }
  }

  function update() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - window.innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / total));
    const idx = Math.min(Math.floor(p * FOODS.length), FOODS.length - 1);
    show(idx);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
  show(0);
}

// ── ORBIT (scroll-driven, faster rotation) ──
function initOrbit() {
  const sec      = document.getElementById('dish-sec');
  const dCenter  = document.getElementById('dCenterImg');
  const dName    = document.getElementById('dName');
  const dPrice   = document.getElementById('dPrice');
  if (!sec) return;

  const ITEMS = [
    { name:'Wagyu Burger',    price:'$24.99', img:'burger'  },
    { name:'Margherita Pizza',price:'$14.99', img:'pizza'   },
    { name:'Omakase Sushi',   price:'$38.99', img:'sushi'   },
    { name:'Truffle Pasta',   price:'$22.99', img:'pasta'   },
  ];

  let mainIdx = -1;

  function update() {
    const r = sec.getBoundingClientRect();
    const total = sec.offsetHeight - window.innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / total));

    // Faster: 5 full rotations across the scroll
    const angle = p * 360 * 5;
    const R = 240;

    for (let i = 0; i < 5; i++) {
      const a = (angle + i * (360 / 5)) * Math.PI / 180;
      const x = Math.cos(a) * R;
      const y = Math.sin(a) * R * 0.3; // More 3D squash
      const sc = 0.55 + 0.45 * ((Math.sin(a) + 1) / 2);
      const orb = document.getElementById('o' + i);
      if (!orb) continue;
      orb.style.left   = `calc(50% + ${x}px - 52px)`;
      orb.style.top    = `calc(50% + ${y}px - 52px)`;
      orb.style.transform = `scale(${sc})`;
      orb.style.zIndex    = Math.round(sc * 10);
      orb.style.filter    = `brightness(${0.45 + 0.55 * sc}) saturate(${0.7 + 0.3 * sc})`;
    }

    // Change center image
    const idx = Math.min(Math.floor(p * ITEMS.length), ITEMS.length - 1);
    if (idx !== mainIdx) {
      mainIdx = idx;
      const item = ITEMS[idx];
      if (dCenter) {
        dCenter.style.opacity = '0';
        dCenter.style.transform = 'scale(1.08)';
        dCenter.style.transition = 'all .3s ease';
        setTimeout(() => {
          dCenter.src = window['IMG_' + item.img.toUpperCase()];
          if (dName)  dName.textContent  = item.name;
          if (dPrice) dPrice.textContent = item.price;
          dCenter.style.opacity   = '1';
          dCenter.style.transform = 'scale(1)';
        }, 280);
      }
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ── PARTICLES ──
function initParticles() {
  const canvas = document.getElementById('pCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', resize);

  const SYMS = ['·'];
  const COLS = ['rgba(196,133,90,', 'rgba(212,149,106,', 'rgba(232,176,144,'];

  class P {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 20;
      this.s = Math.random() * 3.5 + 1.5;
      this.sym = '·';
      this.fs = Math.random() * 14 + 8;
      this.vy = -(Math.random() * 2.5 + 0.8);
      this.vx = (Math.random() - .5) * 1.2;
      this.a  = Math.random() * .6 + .2;
      this.col = COLS[Math.floor(Math.random() * COLS.length)];
      this.life = 0; this.ml = Math.random() * 250 + 120;
      this.wobble = Math.random() * Math.PI * 2;
      this.ws = Math.random() * .035 + .01;
      this.rot = 0; this.rs = (Math.random() - .5) * .04;
    }
    update() {
      this.life++; this.y += this.vy; this.x += this.vx + Math.sin(this.wobble) * .3;
      this.wobble += this.ws; this.rot += this.rs;
      if (this.life > this.ml || this.y < -15) this.reset();
    }
    draw() {
      ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rot);
      ctx.globalAlpha = this.a;
      if (this.sym === '·') {
        ctx.beginPath(); ctx.arc(0, 0, this.s, 0, Math.PI * 2);
        ctx.fillStyle = this.col + this.a + ')';
        ctx.shadowBlur = this.s * 3;
        ctx.shadowColor = this.col + '1)';
        ctx.fill();
        ctx.shadowBlur = 0;
      } else {
        ctx.font = this.fs + 'px serif';
        ctx.fillStyle = this.col + this.a + ')';
        ctx.textAlign = 'center'; ctx.fillText(this.sym, 0, 0);
      }
      ctx.restore();
    }
  }

  const particles = Array.from({ length: 90 }, () => new P());
  particles.forEach(p => { p.y = Math.random() * canvas.height; p.life = Math.random() * 100; });

  (function animP() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animP);
  })();

  // Ingredient tags cycle
  const tags = document.querySelectorAll('.itag');
  let tagI = 0;
  setInterval(() => {
    tags[tagI]?.classList.remove('on');
    tagI = (tagI + 1) % tags.length;
    tags[tagI]?.classList.add('on');
  }, 1800);
}

// ── INIT ALL ──
document.addEventListener('DOMContentLoaded', () => {
  initBurger();
  initFoodSlide();
  initOrbit();
  initParticles();
});
