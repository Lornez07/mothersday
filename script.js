document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initScrollAnimations();
});

function initParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 40;
    
    const shapes = [
        '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>', // Heart
        '<circle cx="12" cy="12" r="6"/>' // Simple dot/sparkle
    ];

    const colors = ['#f4aebf', '#d4af37', '#e6a8d7', '#ffb6c1', '#ffffff'];

    for (let i = 0; i < particleCount; i++) {
        createParticle(container, shapes, colors);
    }
}

function createParticle(container, shapes, colors) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Randomize properties
    const size = Math.random() * 20 + 10; // 10px to 30px
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100; // 0 to 100vw
    const animationDuration = Math.random() * 10 + 10; // 10s to 20s
    const animationDelay = Math.random() * 10; // 0s to 10s
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}vw`;
    particle.style.animationDuration = `${animationDuration}s`;
    particle.style.animationDelay = `${animationDelay}s`;
    
    particle.innerHTML = `<svg viewBox="0 0 24 24" style="fill: ${color};"><g>${shape}</g></svg>`;
    
    container.appendChild(particle);
    
    // Recreate particle when animation ends to keep it infinite but organic
    particle.addEventListener('animationend', () => {
        particle.remove();
        createParticle(container, shapes, colors);
    });
}

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // We keep observing in case we want to re-animate on scroll up, 
                // but usually it's better to unobserve for performance and to keep it visible.
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .zoom-in');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}
