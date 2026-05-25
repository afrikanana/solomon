const navToggle = document.querySelector('.mobile-nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true' ? false : true;
        navToggle.setAttribute('aria-expanded', expanded);
        navMenu.classList.toggle('active');
        document.body.style.overflow = expanded ? 'hidden' : '';
    });
}

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    let currentSection = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        const href = link.getAttribute('href').substring(1);
        if (href === currentSection) {
            link.classList.add('active-link');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
        const targetId = link.getAttribute('href');
        if (targetId && targetId !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        }
    });
});

const projectsData = [
    {
        title: "Network Vulnerability Assessment",
        category: "Penetration Testing",
        description: "Conducted comprehensive network scans and vulnerability assessments using Nmap and Burpsuite to identify security gaps.",
        emoji: "🔍"
    },
    {
        title: "Blue Team Defense Lab",
        category: "Incident Response",
        description: "Simulated real-time attack scenarios and implemented defense strategies using SIEM tools and threat hunting techniques.",
        emoji: "🛡️"
    },
    {
        title: "CTF Security Challenges",
        category: "Ethical Hacking",
        description: "Solved complex capture-the-flag challenges covering cryptography, web exploitation, and privilege escalation.",
        emoji: "🏆"
    },
    {
        title: "Kali Linux Toolkit",
        category: "Security Tools",
        description: "Customized security toolkit for ethical hacking operations including automated reconnaissance scripts.",
        emoji: "⚡"
    }
];

function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = projectsData.map(project => `
    <div class="project-card">
      <div class="project-img">${project.emoji}</div>
      <div class="project-info">
        <span class="project-tag">${project.category}</span>
        <h3>${project.title}</h3>
        <p class="project-desc">${project.description}</p>
      </div>
    </div>
  `).join('');
}

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            formFeedback.textContent = '❌ Please fill in all fields.';
            formFeedback.style.color = '#f97316';
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            formFeedback.textContent = '❌ Please enter a valid email address.';
            return;
        }

        formFeedback.textContent = '🔒 Sending secure message...';
        formFeedback.style.color = '#f97316';

        setTimeout(() => {
            formFeedback.textContent = '✓ Message sent! I\'ll get back to you soon.';
            formFeedback.style.color = '#22c55e';
            contactForm.reset();
            setTimeout(() => {
                formFeedback.textContent = '';
            }, 4000);
        }, 800);
    });
}

const fadeElements = document.querySelectorAll('.project-card, .about-content, .contact-left, .contact-right');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    const resizeFix = () => {
        if (window.innerWidth > 880 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    };
    window.addEventListener('resize', resizeFix);
});