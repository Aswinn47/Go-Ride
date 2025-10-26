// Helper: Load users from localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem('users')) || [];
}

// Helper: Save users
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

// ================== LOGIN ==================
// ================== LOGIN (replace existing login handler) ==================
document.getElementById('login-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const rememberMeEl = document.getElementById('remember-me'); // optional if you add a remember checkbox

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // Save current user to localStorage for session persistence
    const currentUser = { name: user.name || '', email: user.email || '', mobile: user.mobile || '' };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    // optional: remember email separately
    if (rememberMeEl?.checked) {
      localStorage.setItem('rememberedEmail', email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }

    alert('Login successful!');
    // redirect to home (or previous page)
    window.location.href = 'index.html';
  } else {
    alert('Invalid email or password!');
  }
});



document.getElementById('login-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const rememberMe = document.getElementById('remember-me').checked;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }
    alert("Login successful!");
    window.location.href = 'index.html';
  } else {
    alert("Invalid email or password!");
  }
});

// ================== SIGNUP ==================
// ================== SIGNUP (update to auto-login)
document.getElementById('signup-form')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  let users = JSON.parse(localStorage.getItem('users') || '[]');

  if (users.find(u => u.email === email)) {
    alert("Email already registered. Try logging in.");
    return;
  }

  const newUser = { name, mobile, email, password };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // auto-login: set currentUser
  const currentUser = { name, email, mobile };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));

  alert("Account created and logged in!");
  window.location.href = 'index.html';
});


// ================== RESET PASSWORD ==================
document.getElementById('reset-form')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('reset-email').value;
  const newPassword = document.getElementById('new-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;

  if (newPassword !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  let users = getUsers();
  let userIndex = users.findIndex(u => u.email === email);

  if (userIndex === -1) {
    alert("No account found with that email.");
    return;
  }

  users[userIndex].password = newPassword;
  saveUsers(users);

  alert("Password reset successful!");
  window.location.href = 'login.html';
});

// ================== NAVIGATION BUTTONS ==================
document.getElementById('forgot-btn')?.addEventListener('click', () => {
  window.location.href = 'forgot.html';
});

document.getElementById('signup-btn')?.addEventListener('click', () => {
  window.location.href = 'signup.html';
});




// ===== SCROLL TO BOOKING SECTION =====
document.getElementById('book-now-btn')?.addEventListener('click', () => {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
});


// ===== HAMBURGER MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger?.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

/* ===== SMOOTH SCROLL FOR HEADER LINKS (with fixed header offset) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    // If link is just '#', ignore
    if (this.getAttribute('href') === '#') return;
    const targetId = this.getAttribute('href').slice(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      // calculate offset - use header height if present
      const header = document.querySelector('.header');
      const headerHeight = header ? header.offsetHeight : 80;
      const top = targetEl.getBoundingClientRect().top + window.pageYOffset - (headerHeight + 10);

      window.scrollTo({ top, behavior: 'smooth' });

      // close mobile nav if open
      const navMenu = document.getElementById('nav-menu');
      if (navMenu && navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
      }
    }
  });
});

/* ===== ABOUT: Accordion behavior for FAQs ===== */
document.querySelectorAll('.accordion').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    // close all accordions (single-open behavior)
    document.querySelectorAll('.accordion').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.panel').forEach(p => p.style.display = 'none');

    if (!expanded) {
      btn.setAttribute('aria-expanded', 'true');
      const panel = btn.nextElementSibling;
      if (panel && panel.classList.contains('panel')) panel.style.display = 'block';
    }
  });
});

/* Optionally open the first FAQ on load */
const firstAccordion = document.querySelector('.accordion');
if (firstAccordion) firstAccordion.click();

/* ===== CONTACT FORM: Save to localStorage & feedback ===== */
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const phone = document.getElementById('contact-phone').value.trim();
  const topic = document.getElementById('contact-topic').value;
  const message = document.getElementById('contact-message').value.trim();

  if (!name || !email || !topic || !message) {
    alert('Please complete all required fields.');
    return;
  }

  // Basic email validation
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    alert('Please enter a valid email.');
    return;
  }

  const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  messages.push({
    id: Date.now(),
    name, email, phone, topic, message, createdAt: new Date().toISOString()
  });
  localStorage.setItem('contactMessages', JSON.stringify(messages));

  // give user feedback and clear form
  alert('Thank you! Your message has been sent. We will respond within 24 hours.');
  this.reset();
});

/* ===== SERVICE SLIDER (generic initializer used by service pages) ===== */
/* ===== GLOBAL SLIDER INIT (if not present) ===== */
(function globalSliderInit(){
  document.querySelectorAll('.slider').forEach(slider => {
    const images = JSON.parse(slider.getAttribute('data-images') || '[]');
    const imgEl = slider.querySelector('.slide-img');
    if (!imgEl || images.length === 0) return;
    let idx = 0;
    // ensure initial src
    imgEl.src = imgEl.src || images[0];

    const next = slider.querySelector('.slide-next');
    const prev = slider.querySelector('.slide-prev');

    next?.addEventListener('click', () => {
      idx = (idx + 1) % images.length;
      imgEl.src = images[idx];
    });

    prev?.addEventListener('click', () => {
      idx = (idx - 1 + images.length) % images.length;
      imgEl.src = images[idx];
    });
  });
})();


/* ===== BOOKING TAB AUTO-SELECT based on URL query (index.html) ===== */
/* Example link: index.html#booking?service=rental or index.html#booking?service=ride or ?service=intercity */
(function autoSelectBookingTab(){
  if (!document.getElementById('booking')) return;

  // parse query string that may appear after hash fragment
  const raw = location.hash || window.location.href.split('#')[1] || '';
  let serviceParam = null;
  // raw might be "booking?service=ride" or "booking"
  if (raw.includes('?')) {
    const q = raw.split('?')[1];
    const params = new URLSearchParams(q);
    serviceParam = params.get('service');
  }

  // map service names to tab data-tab values
const mapping = {
  'ride': 'ride',
  'car': 'ride',
  'bike': 'ride',
  'auto': 'ride',
  'intercity': 'intercity',
  'rental': 'rental'
};


  if (serviceParam && mapping[serviceParam]) {
    const desired = mapping[serviceParam];
    // wait a tick for DOM to be ready
    setTimeout(() => {
      // find the tab button with matching data-tab
      const tabButton = document.querySelector('.tab[data-tab="' + desired + '"]');
      if (tabButton) tabButton.click();
      // scroll into view (accounting header)
      const booking = document.getElementById('booking');
      if (booking) {
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 80;
        const top = booking.getBoundingClientRect().top + window.pageYOffset - (headerHeight + 8);
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 100);
  }
})();


/* ===== BOOK RIDE FORM ===== */
document.getElementById('book-form')?.addEventListener('submit', function(e){
  e.preventDefault();

  const pickup = document.getElementById('pickup').value.trim();
  const destination = document.getElementById('destination').value.trim();
  const date = document.getElementById('ride-date').value;

  if (!pickup || !destination || !date) {
    alert('Please fill in all fields!');
    return;
  }

  // Save the ride details temporarily in localStorage
  const rideData = { pickup, destination, date };
  localStorage.setItem('rideSearch', JSON.stringify(rideData));

  // Redirect to the ride selection page
  window.location.href = 'ride-selection.html';
});


/* ===== SEARCH RIDE (single booking flow) ===== */
document.getElementById('search-ride-form')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const pickup = document.getElementById('pickup')?.value.trim();
  const destination = document.getElementById('destination')?.value.trim();
  const datetime = document.getElementById('ride-datetime')?.value;

  if (!pickup || !destination || !datetime) {
    alert('Please fill in pickup, destination and date/time.');
    return;
  }

  // Save search details to localStorage for the next page
  const search = { pickup, destination, datetime };
  localStorage.setItem('rideSearch', JSON.stringify(search));

  // Go to selection page
  window.location.href = 'ride-selection.html';
});


/* ===== AUTH UI: show profile avatar instead of Login when logged in ===== */
function authUI() {
  const userArea = document.getElementById('user-area');
  if (!userArea) return;

  const loginBtn = document.getElementById('login-btn');
  const profileBlock = document.getElementById('profile');
  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  const logoutBtn = document.getElementById('logout-btn');
  const profileNameEl = document.getElementById('profile-name');
  const profileEmailEl = document.getElementById('profile-email');
  const avatarEl = document.getElementById('avatar');

  const raw = localStorage.getItem('currentUser');
  const currentUser = raw ? JSON.parse(raw) : null;

  if (currentUser) {
    loginBtn?.classList.add('hidden');
    if (profileBlock) {
      profileBlock.classList.remove('hidden');
      profileBlock.setAttribute('aria-hidden', 'false');
    }

    profileNameEl && (profileNameEl.textContent = currentUser.name || currentUser.email || 'User');
    profileEmailEl && (profileEmailEl.textContent = currentUser.email || '');

    if (avatarEl) {
      let initials = '';
      if (currentUser.name) {
        const parts = currentUser.name.split(' ').filter(Boolean);
        initials = parts.length === 1 ? parts[0].charAt(0) : parts[0].charAt(0) + parts[1].charAt(0);
      } else if (currentUser.email) {
        initials = currentUser.email.charAt(0).toUpperCase();
      } else initials = '?';
      avatarEl.textContent = initials.toUpperCase();
    }

    profileBtn?.addEventListener('click', () => {
      const expanded = profileBtn.getAttribute('aria-expanded') === 'true';
      profileBtn.setAttribute('aria-expanded', String(!expanded));
      if (profileMenu) profileMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', function closeMenu(e){
      if (!profileBlock) return;
      const inside = profileBlock.contains(e.target);
      if (!inside) {
        profileMenu && profileMenu.classList.add('hidden');
        profileBtn && profileBtn.setAttribute('aria-expanded', 'false');
      }
    });

    logoutBtn?.addEventListener('click', () => {
      localStorage.removeItem('currentUser');
      profileMenu && profileMenu.classList.add('hidden');
      profileBlock && profileBlock.classList.add('hidden');
      loginBtn && loginBtn.classList.remove('hidden');
      alert('You have been logged out.');
      window.location.href = 'login.html';
    });

  } else {
    loginBtn && loginBtn.classList.remove('hidden');
    profileBlock && profileBlock.classList.add('hidden');
    profileBlock && profileBlock.setAttribute('aria-hidden', 'true');
  }
}

document.addEventListener('DOMContentLoaded', authUI);
