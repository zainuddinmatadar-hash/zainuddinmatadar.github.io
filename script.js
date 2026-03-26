// ===== EXPLOSION EFFECTS =====
const explosionContainer = document.getElementById('explosion-container');

function createExplosion(x, y) {
    // Create main circle
    const circle = document.createElement('div');
    circle.className = 'explosion-circle';
    const size = Math.random() * 80 + 40;
    circle.style.width = size + 'px';
    circle.style.height = size + 'px';
    circle.style.left = x + 'px';
    circle.style.top = y + 'px';
    explosionContainer.appendChild(circle);

    // Create sparks
    const sparkCount = Math.random() * 12 + 8;
    for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement('div');
        spark.className = 'spark';
        const sparkSize = Math.random() * 6 + 2;
        spark.style.width = sparkSize + 'px';
        spark.style.height = sparkSize + 'px';
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        
        const angle = (i / sparkCount) * Math.PI * 2;
        const distance = Math.random() * 150 + 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance + Math.random() * 60;
        
        spark.style.setProperty('--tx', tx + 'px');
        spark.style.setProperty('--ty', ty + 'px');
        explosionContainer.appendChild(spark);
    }

    // Remove elements after animation
    setTimeout(() => {
        circle.remove();
    }, 1500);
    setTimeout(() => {
        Array.from(explosionContainer.querySelectorAll('.spark')).forEach(spark => spark.remove());
    }, 1200);
}

// Generate random explosions continuously
setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createExplosion(x, y);
}, 800);

// ===== SCROLL GRADIENT BACKGROUND =====
// Keep black background throughout scrolling
// The explosions provide the visual interest in the background

// ===== SMOOTH SCROLL BEHAVIOR =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== NAVBAR ACTIVE LINK =====
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.borderBottomColor = 'transparent';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.borderBottomColor = 'white';
        }
    });
});

// ===== FADE-IN ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== FORM SUBMISSION (Optional Enhancement) =====
// If you add a contact form in the future, you can handle it here
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully!');
});
