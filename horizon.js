// Horizon Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHorizonAnimations();
    initTechnologyExplorer();
    initRoadmapAnimations();
    initResearchInteractions();
    initFadeInAnimations();
    initPerformanceOptimizations();
});

// Horizon Visual Animations
function initHorizonAnimations() {
    const rings = document.querySelectorAll('.horizon-ring');
    const core = document.querySelector('.quantum-core');
    
    // Add interactive hover effects
    if (core) {
        core.addEventListener('mouseenter', () => {
            rings.forEach((ring, index) => {
                ring.style.animationPlayState = 'paused';
                ring.style.transform = `rotate(${index * 120}deg) scale(1.1)`;
                ring.style.borderColor = `rgba(100, 255, 218, ${0.6 + index * 0.1})`;
            });
        });
        
        core.addEventListener('mouseleave', () => {
            rings.forEach(ring => {
                ring.style.animationPlayState = 'running';
                ring.style.transform = '';
                ring.style.borderColor = '';
            });
        });
    }
    
    // Parallax effect for horizon rings
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        rings.forEach((ring, index) => {
            const speed = (index + 1) * 0.1;
            ring.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * speed}deg)`;
        });
    });
}

// Technology Explorer
function initTechnologyExplorer() {
    const techData = {
        'quantum-internet': {
            title: 'Internet Quantique',
            description: 'Un réseau de communication révolutionnaire basé sur l\'intrication quantique, offrant une sécurité absolue et des vitesses de transmission instantanées.',
            features: [
                {
                    name: 'Sécurité Quantique',
                    description: 'Communication inviolable grâce aux lois de la physique quantique'
                },
                {
                    name: 'Téléportation Quantique',
                    description: 'Transfert instantané d\'information quantique sur de longues distances'
                },
                {
                    name: 'Réseau Distribué',
                    description: 'Infrastructure décentralisée résistante aux pannes'
                },
                {
                    name: 'Applications Futures',
                    description: 'Cloud quantique, calcul distribué, synchronisation globale'
                }
            ],
            timeline: '2030-2035',
            challenges: ['Maintien de la cohérence sur de longues distances', 'Développement de répéteurs quantiques', 'Standardisation des protocoles']
        },
        'quantum-ai': {
            title: 'Intelligence Artificielle Quantique',
            description: 'L\'fusion de l\'IA et de l\'informatique quantique pour créer des systèmes d\'apprentissage exponentiellement plus puissants.',
            features: [
                {
                    name: 'Apprentissage Quantique',
                    description: 'Algorithmes d\'apprentissage exploitant la superposition quantique'
                },
                {
                    name: 'Optimisation Avancée',
                    description: 'Résolution de problèmes d\'optimisation complexes en temps polynomial'
                },
                {
                    name: 'Reconnaissance de Motifs',
                    description: 'Détection de patterns dans des espaces de données exponentiels'
                },
                {
                    name: 'Créativité Artificielle',
                    description: 'Génération de solutions créatives par exploration quantique'
                }
            ],
            timeline: '2026-2030',
            challenges: ['Intégration IA classique-quantique', 'Gestion du bruit quantique', 'Développement d\'algorithmes hybrides']
        },
        'quantum-sensors': {
            title: 'Capteurs Quantiques',
            description: 'Des dispositifs de mesure d\'une précision inégalée, exploitant les propriétés quantiques pour détecter les plus infimes variations.',
            features: [
                {
                    name: 'Précision Atomique',
                    description: 'Mesures avec une précision limitée uniquement par les lois quantiques'
                },
                {
                    name: 'Détection Médicale',
                    description: 'Imagerie cérébrale et détection précoce de maladies'
                },
                {
                    name: 'Navigation Quantique',
                    description: 'Positionnement précis sans GPS'
                },
                {
                    name: 'Géologie Quantique',
                    description: 'Détection de ressources souterraines et surveillance sismique'
                }
            ],
            timeline: '2024-2028',
            challenges: ['Miniaturisation des systèmes', 'Réduction des coûts', 'Robustesse environnementale']
        },
        'quantum-simulation': {
            title: 'Simulation Quantique',
            description: 'Modélisation précise de systèmes quantiques complexes pour accélérer la découverte scientifique et le développement technologique.',
            features: [
                {
                    name: 'Chimie Quantique',
                    description: 'Simulation de réactions chimiques et conception de nouveaux matériaux'
                },
                {
                    name: 'Physique des Matériaux',
                    description: 'Étude des propriétés quantiques des matériaux'
                },
                {
                    name: 'Biologie Moléculaire',
                    description: 'Modélisation des processus biologiques quantiques'
                },
                {
                    name: 'Énergie Propre',
                    description: 'Développement de nouvelles technologies énergétiques'
                }
            ],
            timeline: '2025-2030',
            challenges: ['Échelle des simulations', 'Validation expérimentale', 'Interprétation des résultats']
        },
        'topological-qubits': {
            title: 'Qubits Topologiques',
            description: 'Une nouvelle génération de qubits ultra-stables, protégés par les propriétés topologiques de la matière.',
            features: [
                {
                    name: 'Stabilité Intrinsèque',
                    description: 'Protection naturelle contre la décohérence'
                },
                {
                    name: 'Correction d\'Erreurs',
                    description: 'Réduction drastique des erreurs quantiques'
                },
                {
                    name: 'Scalabilité',
                    description: 'Architecture favorable aux grands systèmes quantiques'
                },
                {
                    name: 'Fiabilité',
                    description: 'Calculs quantiques tolérants aux pannes'
                }
            ],
            timeline: '2030-2040',
            challenges: ['Création de matériaux topologiques', 'Manipulation des anyons', 'Démonstration expérimentale']
        },
        'quantum-cloud': {
            title: 'Cloud Quantique',
            description: 'Accès démocratisé à la puissance de calcul quantique via des plateformes cloud sécurisées et évolutives.',
            features: [
                {
                    name: 'Accès Universel',
                    description: 'Calcul quantique accessible à tous via internet'
                },
                {
                    name: 'Ressources Partagées',
                    description: 'Optimisation de l\'utilisation des ordinateurs quantiques'
                },
                {
                    name: 'Développement Simplifié',
                    description: 'Outils et APIs pour développeurs'
                },
                {
                    name: 'Écosystème Quantique',
                    description: 'Marketplace d\'algorithmes et de services quantiques'
                }
            ],
            timeline: '2024-2027',
            challenges: ['Latence réseau', 'Sécurité des données', 'Standardisation des interfaces']
        }
    };
    
    window.exploreTechnology = function(techId) {
        const tech = techData[techId];
        if (!tech) return;
        
        const diveContent = document.getElementById('tech-dive-content');
        if (!diveContent) return;
        
        diveContent.innerHTML = `
            <h3>${tech.title}</h3>
            <p>${tech.description}</p>
            
            <div class="dive-features">
                ${tech.features.map(feature => `
                    <div class="dive-feature">
                        <h4>${feature.name}</h4>
                        <p>${feature.description}</p>
                    </div>
                `).join('')}
            </div>
            
            <div class="tech-timeline">
                <h4>Chronologie de Développement</h4>
                <p><strong>Période estimée:</strong> ${tech.timeline}</p>
            </div>
            
            <div class="tech-challenges">
                <h4>Défis Techniques</h4>
                <ul>
                    ${tech.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                </ul>
            </div>
        `;
        
        diveContent.style.display = 'block';
        diveContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Add animation
        diveContent.style.opacity = '0';
        diveContent.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            diveContent.style.transition = 'all 0.5s ease';
            diveContent.style.opacity = '1';
            diveContent.style.transform = 'translateY(0)';
        }, 100);
    };
}

// Roadmap Animations
function initRoadmapAnimations() {
    const milestones = document.querySelectorAll('.roadmap-milestone');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const milestoneObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate progress bars
                const progressBars = entry.target.querySelectorAll('.progress-fill');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-out';
                        bar.style.width = width;
                    }, 500);
                });
                
                // Animate milestone marker
                const marker = entry.target.querySelector('.milestone-marker');
                if (marker) {
                    marker.style.transform = 'translateX(-50%) scale(0)';
                    setTimeout(() => {
                        marker.style.transition = 'transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                        marker.style.transform = 'translateX(-50%) scale(1)';
                    }, 300);
                }
            }
        });
    }, observerOptions);
    
    milestones.forEach(milestone => {
        milestoneObserver.observe(milestone);
    });
}

// Research Interactions
function initResearchInteractions() {
    const researchCards = document.querySelectorAll('.research-card');
    
    researchCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'research-ripple';
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: radial-gradient(circle, rgba(100, 255, 218, 0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: researchRipple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            card.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
        
        // Add click interaction for future expansion
        card.addEventListener('click', () => {
            const field = card.dataset.field;
            console.log(`Research field clicked: ${field}`);
            // Future: Could open detailed research information
        });
    });
    
    // Add CSS for ripple animation
    if (!document.getElementById('research-ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'research-ripple-styles';
        style.textContent = `
            @keyframes researchRipple {
                0% {
                    width: 0;
                    height: 0;
                    opacity: 1;
                }
                100% {
                    width: 300px;
                    height: 300px;
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Fade-in animations for sections
function initFadeInAnimations() {
    const sections = document.querySelectorAll('.future-tech-section, .challenges-section, .research-section, .cta-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate child elements with stagger
                const children = entry.target.querySelectorAll('.tech-card, .challenge-card, .research-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease-out';
        
        // Initially hide child elements
        const children = section.querySelectorAll('.tech-card, .challenge-card, .research-card');
        children.forEach(child => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'all 0.5s ease-out';
        });
        
        sectionObserver.observe(section);
    });
}

// Performance optimizations
function initPerformanceOptimizations() {
    // Reduce animations on low-end devices
    const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    if (isLowEndDevice) {
        document.body.classList.add('reduced-motion');
        
        // Add CSS for reduced motion
        if (!document.getElementById('reduced-motion-styles')) {
            const style = document.createElement('style');
            style.id = 'reduced-motion-styles';
            style.textContent = `
                .reduced-motion * {
                    animation-duration: 0.1s !important;
                    transition-duration: 0.1s !important;
                }
                .reduced-motion .horizon-ring {
                    animation: none !important;
                }
                .reduced-motion .quantum-core {
                    animation: none !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Throttle scroll events
    let scrollTimeout;
    const originalScrollHandler = window.onscroll;
    
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            if (originalScrollHandler) {
                originalScrollHandler();
            }
        }, 16); // ~60fps
    });
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for accessibility
if (!document.getElementById('accessibility-styles')) {
    const style = document.createElement('style');
    style.id = 'accessibility-styles';
    style.textContent = `
        .keyboard-navigation .explore-tech-btn:focus,
        .keyboard-navigation .cta-btn:focus,
        .keyboard-navigation .research-card:focus {
            outline: 2px solid #64ffda;
            outline-offset: 2px;
        }
        
        .explore-tech-btn:focus-visible,
        .cta-btn:focus-visible,
        .research-card:focus-visible {
            outline: 2px solid #64ffda;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
}