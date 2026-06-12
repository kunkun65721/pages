// ===== DOM Elements =====
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const tabBtns = document.querySelectorAll('.tab-btn');
const screenshotItems = document.querySelectorAll('.screenshot-item');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const fadeInElements = document.querySelectorAll('.fade-in');
const screenshotImages = document.querySelectorAll('.screenshot-item img');

// ===== Navbar Scroll Effect =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow on scroll
    if (currentScroll > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ===== Mobile Menu Toggle =====
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// ===== Screenshot Tab Switching =====
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Get tab id
        const tabId = btn.getAttribute('data-tab');

        // Hide all screenshot items
        screenshotItems.forEach(item => {
            item.classList.remove('active');
        });

        // Show selected screenshot
        const targetItem = document.getElementById(`tab-${tabId}`);
        if (targetItem) {
            targetItem.classList.add('active');
        }
    });
});

// ===== Image Modal =====
screenshotImages.forEach(img => {
    img.addEventListener('click', () => {
        modal.classList.add('active');
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== Scroll Fade In Animation =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing after animation
            // fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
fadeInElements.forEach(el => {
    fadeObserver.observe(el);
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Counter Animation (Optional - for stats) =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ===== Parallax Effect for Hero Banner =====
const heroBanner = document.querySelector('.hero-banner');

window.addEventListener('scroll', () => {
    if (heroBanner) {
        const scrolled = window.pageYOffset;
        const bannerHeight = heroBanner.offsetHeight;

        if (scrolled < bannerHeight) {
            heroBanner.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial fade-in check
    fadeInElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });

    // Add loading animation
    document.body.classList.add('loaded');
});

// ===== Active Navigation Link Highlight =====
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = 'var(--primary-dark)';
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ===== Easter Egg: Console Message =====
console.log('%c🌸 HanaAgent', 'font-size: 24px; font-weight: bold; color: #e8a87c;');
console.log('%c一个有记忆、有灵魂的私人 AI 助理', 'font-size: 14px; color: #666;');
console.log('%chttps://github.com/liliMozi/openhanako', 'font-size: 12px; color: #85cdca;');
