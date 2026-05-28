// =============================================
// MAISON — Main App Logic
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initHero();
  initReveal();
  initCart();
  initAuth();
  initMute();
});

window.addEventListener('load', () => {
  const loader = document.getElementById('globalLoader');
  if (loader) loader.classList.add('hidden');
});

// ── CURSOR ──────────────────────────────────
function initCursor() {
  const cur  = document.getElementById('cur');
  const curR = document.getElementById('curR');
  let mx=0, my=0, rx=0, ry=0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
  });

  (function loop() {
    rx += (mx - rx) * 0.24;
    ry += (my - ry) * 0.24;
    curR.style.left = rx + 'px';
    curR.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('button, a, .mc, .gi, .orb, .itag, .feat-img, .d-center').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.width  = '12px'; cur.style.height  = '12px';
      curR.style.width = '48px'; curR.style.height = '48px';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.width  = '7px';  cur.style.height  = '7px';
      curR.style.width = '32px'; curR.style.height = '32px';
    });
  });
}

// ── NAV ─────────────────────────────────────
function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('nav')?.classList.toggle('scrolled', scrollY > 50);
  });

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.mob-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

// ── HERO ENTRANCE ───────────────────────────
function initHero() {
  setTimeout(() => {
    ['ho','hh','hp','hb'].forEach(id => document.getElementById(id)?.classList.add('in'));
  }, 180);
}

// ── SCROLL REVEAL ───────────────────────────
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: .1, rootMargin: '0px 0px -55px 0px' });
  document.querySelectorAll('.rv').forEach(el => obs.observe(el));
}

// ── VIDEO MUTE ──────────────────────────────
function initMute() {
  const btn = document.getElementById('muteBtn');
  const vid = document.getElementById('heroVid');
  if (!btn || !vid) return;
  btn.addEventListener('click', () => {
    vid.muted = !vid.muted;
    btn.textContent = vid.muted ? '🔇' : '🔊';
  });
}

// ── TOAST ───────────────────────────────────
function showToast(msg, dur = 3000) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}

// ── CART ─────────────────────────────────────
function initCart() {
  window.MaisonDB?.Cart.updateBadge();

  // Cart button open
  document.getElementById('cartBtn')?.addEventListener('click', openCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
  document.getElementById('cartClose')?.addEventListener('click', closeCart);

  // Checkout
  document.getElementById('checkoutBtn')?.addEventListener('click', async () => {
    const cart  = window.MaisonDB.Cart.get();
    const total = window.MaisonDB.Cart.total();
    if (!cart.length) return;

    const user = await window.MaisonDB.Auth.getUser();
    if (!user) { closeCart(); openAuth(); showToast('Please sign in to checkout'); return; }

    const { data, error } = await window.MaisonDB.Orders.create(cart, total);
    if (error) { showToast('Error: ' + error.message); return; }

    window.MaisonDB.Cart.clear();
    renderCart();
    closeCart();
    showToast('🎉 Order placed! Estimated 30 min delivery.');
  });
}

function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCart();
}

function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCart() {
  const cart   = window.MaisonDB?.Cart.get() || [];
  const items  = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const total  = document.getElementById('cartTotal');
  if (!items) return;

  if (!cart.length) {
    items.innerHTML = '<div class="cart-empty"><span>🛒</span><p>Your cart is empty</p></div>';
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  if (total) total.textContent = '$' + window.MaisonDB.Cart.total().toFixed(2);

  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
      </div>
    </div>`).join('');
}

function changeQty(id, delta) {
  window.MaisonDB?.Cart.updateQty(id, delta);
  renderCart();
}

// Global addToCart called from HTML
window.addToCart = function(product) {
  window.MaisonDB?.Cart.add(product);
  showToast(`🛒 ${product.name} added to cart!`);
};

// ── AUTH ─────────────────────────────────────
let isSignup = false;

function initAuth() {
  document.getElementById('loginBtn')?.addEventListener('click', openAuth);
  document.getElementById('authClose')?.addEventListener('click', closeAuth);
  document.getElementById('authOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('authOverlay')) closeAuth();
  });
  document.getElementById('switchMode')?.addEventListener('click', e => {
    e.preventDefault();
    isSignup = !isSignup;
    updateAuthMode();
  });
  document.getElementById('authSubmit')?.addEventListener('click', handleAuth);

  // Watch auth state
  window.MaisonDB?.Auth.onAuthChange((event, session) => {
    updateAuthButton(session?.user);
  });

  // Check existing session
  window.MaisonDB?.Auth.getUser().then(user => updateAuthButton(user));
}

function openAuth() {
  document.getElementById('authOverlay').style.display = 'flex';
}
function closeAuth() {
  document.getElementById('authOverlay').style.display = 'none';
  document.getElementById('authError').textContent = '';
}

function updateAuthMode() {
  const nameGroup = document.getElementById('nameGroup');
  document.getElementById('authTitle').textContent    = isSignup ? 'Create Account' : 'Welcome Back';
  document.getElementById('authSub').textContent      = isSignup ? 'Join Maison today' : 'Sign in to your account';
  document.getElementById('authSubmit').textContent   = isSignup ? 'Sign Up' : 'Sign In';
  document.getElementById('switchText').textContent   = isSignup ? 'Already have an account? ' : "Don't have an account? ";
  document.getElementById('switchMode').textContent   = isSignup ? 'Sign in' : 'Sign up';
  if (nameGroup) nameGroup.style.display = isSignup ? 'block' : 'none';
}

async function handleAuth() {
  const email = document.getElementById('authEmail')?.value.trim();
  const pass  = document.getElementById('authPass')?.value;
  const name  = document.getElementById('authName')?.value.trim();
  const errEl = document.getElementById('authError');

  if (!email || !pass) { errEl.textContent = 'Please fill in all fields'; return; }

  document.getElementById('authSubmit').textContent = isSignup ? 'Creating...' : 'Signing in...';

  const { error } = isSignup
    ? await window.MaisonDB.Auth.signUp(email, pass, name)
    : await window.MaisonDB.Auth.signIn(email, pass);

  if (error) {
    errEl.textContent = error.message;
    document.getElementById('authSubmit').textContent = isSignup ? 'Sign Up' : 'Sign In';
    return;
  }

  closeAuth();
  showToast(isSignup ? '🎉 Welcome to Maison!' : '👋 Welcome back!');
}

function updateAuthButton(user) {
  const btn = document.getElementById('loginBtn');
  if (!btn) return;
  if (user) {
    btn.textContent = 'Sign Out';
    btn.onclick = async () => {
      await window.MaisonDB?.Auth.signOut();
      showToast('Signed out. See you soon!');
    };
  } else {
    btn.textContent = 'Sign In';
    btn.onclick = openAuth;
  }
}
