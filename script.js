  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevents the page from redirecting
    
    const formData = new FormData(this);
    
    try {
      const response = await fetch(this.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Hide the form and show the success div
        contactForm.style.display = 'none';
        formSuccess.style.display = 'block';
      } else {
        alert("Submission failed. Please try again or email us directly.");
      }
    } catch (error) {
      alert("There was an error connecting to the server.");
    }
  });
</script>
<script>
// Custom cursor
const cur = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
let ringX = mouseX, ringY = mouseY;
let isHovering = false;
let targetRect = null;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  if (!isHovering) {
    cur.style.left = mouseX + 'px'; cur.style.top = mouseY + 'px';
  }
});

function animateCursor() {
  if (!isHovering) {
    ringX += (mouseX - ringX) * 0.2; ringY += (mouseY - ringY) * 0.2;
    ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
    ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderRadius = '50px';
    ring.style.background = 'transparent';
    ring.style.borderColor = 'rgba(201,169,110,0.35)';
  } else if (targetRect) {
    ring.style.left = (targetRect.left + targetRect.width/2) + 'px';
    ring.style.top = (targetRect.top + targetRect.height/2) + 'px';
    ring.style.width = (targetRect.width + 16) + 'px';
    ring.style.height = (targetRect.height + 16) + 'px';
    ring.style.borderRadius = '4px';
    ring.style.background = 'rgba(201,169,110,0.05)';
    ring.style.borderColor = 'transparent';
  }
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a:not(.project-card), button, input, select, textarea').forEach(el => {
  el.addEventListener('mouseenter', (e) => {
    isHovering = true; targetRect = e.target.getBoundingClientRect(); cur.style.opacity = '0';
  });
  el.addEventListener('mouseleave', () => {
    isHovering = false; targetRect = null; cur.style.opacity = '1';
  });
});

// Navbar
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 60);
});

// Mobile nav
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');
hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => obs.observe(el));

// Contact form
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.style.display = 'none';
  success.style.display = 'block';
});

// Show More Work
const showMoreBtn = document.getElementById('showMoreBtn');
if (showMoreBtn) {
  showMoreBtn.addEventListener('click', () => {
    document.querySelectorAll('.hidden-work').forEach((el, index) => {
      el.style.display = 'grid';
      // Slight delay to allow CSS to register the display change before animating
      setTimeout(() => el.classList.add('visible'), 50 + (index * 100));
    });
    showMoreBtn.parentElement.style.display = 'none';
  });
}

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});
