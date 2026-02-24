/* ============================================
   DIWAKAR PORTFOLIO — JAVASCRIPT
   ============================================ */

/* ---------- PARTICLES ---------- */
(function createParticles() {
    const container = document.getElementById('particles');
    const count = 28;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: 0;
    `;
        container.appendChild(p);
    }
})();

/* ---------- NAVBAR ---------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Back to top button
    const btn = document.getElementById('backToTop');
    btn.classList.toggle('visible', window.scrollY > 400);

    // Active nav link
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 120) current = section.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });

    // AOS trigger
    triggerAOS();
});

/* ---------- HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksContainer.classList.toggle('open');
});

navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinksContainer.classList.remove('open');
    });
});

/* ---------- AOS (Animate On Scroll) ---------- */
function triggerAOS() {
    document.querySelectorAll('[data-aos]').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            const delay = parseInt(el.getAttribute('data-delay') || 0);
            setTimeout(() => el.classList.add('aos-visible'), delay);
        }
    });
}
// Initial trigger
setTimeout(triggerAOS, 100);

/* ---------- TYPEWRITER ---------- */
const roles = [
    'Web Developer 💻',
    'AI Enthusiast 🤖',
    'Problem Solver 🧠',
    'Full-Stack Learner 🚀',
    'Data Science Student 📊'
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeEl = document.getElementById('typewriter');

function typeWriter() {
    const current = roles[roleIndex];
    if (!isDeleting) {
        typeEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeWriter, 2000);
            return;
        }
    } else {
        typeEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeWriter, isDeleting ? 60 : 90);
}
typeWriter();

/* ---------- SKILL BARS ---------- */
function animateSkillBars() {
    document.querySelectorAll('.skill-fill').forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && !bar.classList.contains('animated')) {
            bar.classList.add('animated');
            bar.style.width = bar.getAttribute('data-width') + '%';
        }
    });
}
window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', () => { animateSkillBars(); triggerAOS(); });

/* ---------- BACK TO TOP ---------- */
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- SMOOTH SCROLL for nav links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ---------- CONTACT FORM (safe — only on contact page) ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const status = document.getElementById('formStatus');
        const btn = this.querySelector('button[type=submit]');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        setTimeout(() => {
            status.textContent = "✅ Message sent! I'll get back to you soon.";
            btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            this.reset();
            setTimeout(() => { status.textContent = ''; }, 5000);
        }, 1800);
    });
}

/* ---------- COUNTER ANIMATION (safe) ---------- */
function animateCounter(el) {
    const target = parseInt(el.textContent);
    let current = 0;
    const step = target / 50;
    const interval = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target + '+'; clearInterval(interval); }
        else { el.textContent = Math.floor(current) + '+'; }
    }, 30);
}

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-number').forEach(el => animateCounter(el));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
}

/* ---------- CARD TILT EFFECT ---------- */
document.querySelectorAll('.project-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
        card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* ---------- PROJECT FILTER TABS ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            document.querySelectorAll('#projectsGrid .project-card').forEach(card => {
                const cats = card.getAttribute('data-category') || '';
                if (filter === 'all' || cats.includes(filter)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

