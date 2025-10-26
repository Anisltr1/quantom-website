// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeAnimations();
    initializeComparison();
    initializeScrollEffects();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scrolling for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
        }
    });
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.pillar-card, .comparison-side, .section-header');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Quantum particles animation enhancement
    createQuantumParticles();
}

// Create additional quantum particles
function createQuantumParticles() {
    const particlesContainer = document.querySelector('.quantum-particles');
    if (!particlesContainer) return;

    // Create floating particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: ${getRandomQuantumColor()};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
            opacity: ${Math.random() * 0.7 + 0.3};
            box-shadow: 0 0 10px currentColor;
        `;
        particlesContainer.appendChild(particle);
    }

    // Add CSS animation for floating particles
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes float-particle {
                0% {
                    transform: translate(0, 100vh) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 200 - 100}px, -100px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

function getRandomQuantumColor() {
    const colors = ['#64ffda', '#7c3aed', '#ec4899', '#00d4ff', '#8b5cf6'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Initialize comparison section
function initializeComparison() {
    const classicalSwitch = document.getElementById('classical-switch');
    const classicalState = document.getElementById('classical-state');
    const blochVector = document.getElementById('bloch-vector');

    if (classicalSwitch && classicalState) {
        // Classical bit toggle
        let isOn = false;
        
        classicalSwitch.addEventListener('click', function() {
            isOn = !isOn;
            this.classList.toggle('on', isOn);
            classicalState.textContent = isOn ? '1' : '0';
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });

        // Auto-toggle demonstration
        setInterval(() => {
            if (Math.random() > 0.7) { // 30% chance every interval
                classicalSwitch.click();
            }
        }, 3000);
    }

    // Enhanced Bloch sphere animation
    if (blochVector) {
        let angle = 0;
        setInterval(() => {
            angle += 2;
            const x = Math.sin(angle * Math.PI / 180) * 20;
            const y = Math.cos(angle * Math.PI / 180) * 10;
            blochVector.style.transform = `translate(-50%, -100%) rotateZ(${x}deg) rotateX(${y}deg)`;
        }, 100);
    }
}

// Scroll effects
function initializeScrollEffects() {
    // Parallax effect for hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.quantum-particles');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Progress indicator (optional)
    createScrollProgress();
}

function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #64ffda, #7c3aed);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced quantum visualizations
class QuantumVisualizer {
    constructor() {
        this.initializeQuantumEffects();
    }

    initializeQuantumEffects() {
        // Create quantum field effect
        this.createQuantumField();
        
        // Initialize particle systems
        this.initializeParticleSystems();
    }

    createQuantumField() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const field = document.createElement('canvas');
        field.className = 'quantum-field';
        field.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            opacity: 0.3;
            z-index: 1;
        `;
        
        hero.appendChild(field);
        
        const ctx = field.getContext('2d');
        field.width = window.innerWidth;
        field.height = window.innerHeight;

        // Quantum field animation
        let time = 0;
        const animate = () => {
            ctx.clearRect(0, 0, field.width, field.height);
            
            // Draw quantum field lines
            ctx.strokeStyle = '#64ffda';
            ctx.lineWidth = 1;
            ctx.globalAlpha = 0.5;
            
            for (let x = 0; x < field.width; x += 50) {
                for (let y = 0; y < field.height; y += 50) {
                    const wave = Math.sin((x + time) * 0.01) * Math.cos((y + time) * 0.01) * 20;
                    
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + wave, y + wave);
                    ctx.stroke();
                }
            }
            
            time += 2;
            requestAnimationFrame(animate);
        };
        
        animate();

        // Resize handler
        window.addEventListener('resize', debounce(() => {
            field.width = window.innerWidth;
            field.height = window.innerHeight;
        }, 250));
    }

    initializeParticleSystems() {
        // Add interactive particle effects on hover
        const pillarCards = document.querySelectorAll('.pillar-card');
        
        pillarCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createCardParticles(card);
            });
        });
    }

    createCardParticles(card) {
        const rect = card.getBoundingClientRect();
        const particleCount = 10;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: #64ffda;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                animation: particle-burst 1s ease-out forwards;
                box-shadow: 0 0 10px #64ffda;
            `;
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
        
        // Add particle burst animation if not exists
        if (!document.querySelector('#particle-burst-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-burst-styles';
            style.textContent = `
                @keyframes particle-burst {
                    0% {
                        transform: scale(1) translate(0, 0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(0) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize quantum visualizer
const quantumViz = new QuantumVisualizer();

// Performance optimization
function optimizePerformance() {
    // Reduce animations on low-performance devices
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('reduced-motion');
        
        // Add reduced motion styles
        const style = document.createElement('style');
        style.textContent = `
            .reduced-motion * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize performance optimizations
optimizePerformance();

// Error handling
window.addEventListener('error', function(e) {
    console.warn('Non-critical error caught:', e.error);
    // Continue execution without breaking the user experience
});

// Accessibility enhancements
function enhanceAccessibility() {
    // Add keyboard navigation for interactive elements
    const interactiveElements = document.querySelectorAll('.cta-button, .pillar-link, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Add focus indicators
    const style = document.createElement('style');
    style.textContent = `
        .cta-button:focus,
        .pillar-link:focus,
        .nav-link:focus {
            outline: 2px solid #64ffda;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
}

// Initialize accessibility enhancements
enhanceAccessibility();