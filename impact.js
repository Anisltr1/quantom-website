// Impact Page Interactive Elements

document.addEventListener('DOMContentLoaded', function() {
    initializeNetworkAnimation();
    initializeApplicationExplorer();
    initializeTimelineAnimation();
    initializeCompanyCards();
    initializeAnimations();
});

// Network Animation
function initializeNetworkAnimation() {
    const nodes = document.querySelectorAll('.network-node');
    const networkContainer = document.querySelector('.quantum-network');
    
    if (!networkContainer) return;
    
    // Create connection lines between nodes
    createNetworkConnections(nodes);
    
    // Add hover effects
    nodes.forEach((node, index) => {
        node.addEventListener('mouseenter', () => {
            highlightConnections(index);
            showNodeInfo(node);
        });
        
        node.addEventListener('mouseleave', () => {
            resetConnections();
            hideNodeInfo();
        });
    });
    
    // Animate network periodically
    setInterval(() => {
        animateNetworkPulse();
    }, 5000);
}

function createNetworkConnections(nodes) {
    const networkContainer = document.querySelector('.quantum-network');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.pointerEvents = 'none';
    svg.style.zIndex = '1';
    
    // Create connections between adjacent nodes
    const connections = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], // Outer ring
        [0, 3], [1, 4], [2, 5] // Cross connections
    ];
    
    connections.forEach(([start, end]) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'connection-line');
        line.style.stroke = 'rgba(100, 255, 218, 0.2)';
        line.style.strokeWidth = '2';
        line.style.transition = 'all 0.3s ease';
        
        // Calculate positions
        const startNode = nodes[start];
        const endNode = nodes[end];
        const startRect = startNode.getBoundingClientRect();
        const endRect = endNode.getBoundingClientRect();
        const containerRect = networkContainer.getBoundingClientRect();
        
        const x1 = startRect.left - containerRect.left + startRect.width / 2;
        const y1 = startRect.top - containerRect.top + startRect.height / 2;
        const x2 = endRect.left - containerRect.left + endRect.width / 2;
        const y2 = endRect.top - containerRect.top + endRect.height / 2;
        
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        
        svg.appendChild(line);
    });
    
    networkContainer.appendChild(svg);
}

function highlightConnections(nodeIndex) {
    const lines = document.querySelectorAll('.connection-line');
    lines.forEach(line => {
        line.style.stroke = 'rgba(100, 255, 218, 0.6)';
        line.style.strokeWidth = '3';
    });
}

function resetConnections() {
    const lines = document.querySelectorAll('.connection-line');
    lines.forEach(line => {
        line.style.stroke = 'rgba(100, 255, 218, 0.2)';
        line.style.strokeWidth = '2';
    });
}

function showNodeInfo(node) {
    const field = node.dataset.field;
    const fieldNames = {
        medicine: 'Médecine',
        finance: 'Finance',
        ai: 'Intelligence Artificielle',
        security: 'Sécurité',
        energy: 'Énergie',
        logistics: 'Logistique'
    };
    
    // Create tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'node-tooltip';
    tooltip.textContent = fieldNames[field] || field;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.9);
        color: #64ffda;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 500;
        pointer-events: none;
        z-index: 1000;
        transform: translate(-50%, -120%);
        white-space: nowrap;
        border: 1px solid rgba(100, 255, 218, 0.3);
    `;
    
    node.appendChild(tooltip);
}

function hideNodeInfo() {
    const tooltips = document.querySelectorAll('.node-tooltip');
    tooltips.forEach(tooltip => tooltip.remove());
}

function animateNetworkPulse() {
    const nodes = document.querySelectorAll('.network-node');
    nodes.forEach((node, index) => {
        setTimeout(() => {
            node.style.transform = 'scale(1.1)';
            node.style.boxShadow = '0 0 50px rgba(100, 255, 218, 0.6)';
            
            setTimeout(() => {
                node.style.transform = '';
                node.style.boxShadow = '';
            }, 300);
        }, index * 100);
    });
}

// Application Explorer
function initializeApplicationExplorer() {
    // Application data
    window.applicationData = {
        medicine: {
            title: 'Médecine & Découverte de Médicaments',
            icon: '🧬',
            description: 'L\'informatique quantique révolutionne la découverte de médicaments en permettant la simulation précise des interactions moléculaires. Cette capacité transforme fondamentalement notre approche du développement pharmaceutique.',
            stats: {
                'Temps de développement': '2-3 ans vs 10-15 ans',
                'Coût de développement': '-80%',
                'Précision des simulations': '+1000%',
                'Nouvelles molécules': '+500% par an'
            },
            details: 'Les ordinateurs quantiques peuvent simuler les interactions complexes entre les molécules de médicaments et les protéines cibles avec une précision impossible à atteindre avec les ordinateurs classiques. Cette capacité accélère drastiquement la phase de découverte et réduit les coûts de développement.'
        },
        finance: {
            title: 'Finance & Optimisation',
            icon: '💰',
            description: 'L\'optimisation quantique transforme la finance en permettant l\'analyse de risques en temps réel et l\'optimisation de portefeuilles complexes avec des milliers de variables.',
            stats: {
                'Vitesse d\'optimisation': '1000x plus rapide',
                'Variables simultanées': '10,000+',
                'Précision des prédictions': '+300%',
                'Réduction des risques': '-50%'
            },
            details: 'Les algorithmes quantiques excellent dans la résolution de problèmes d\'optimisation complexes. En finance, cela se traduit par une meilleure gestion des risques, des stratégies de trading plus sophistiquées et une allocation d\'actifs optimisée en temps réel.'
        },
        ai: {
            title: 'IA & Apprentissage Automatique',
            icon: '🤖',
            description: 'L\'apprentissage automatique quantique ouvre de nouvelles possibilités pour l\'IA, avec des algorithmes capables de traiter des données exponentiellement plus complexes.',
            stats: {
                'Vitesse d\'entraînement': 'Exponentielle',
                'Complexité des modèles': 'Illimitée',
                'Précision': '+400%',
                'Données traitées': 'Téraoctets/seconde'
            },
            details: 'Les réseaux de neurones quantiques et les algorithmes d\'apprentissage quantique permettent de traiter des ensembles de données massifs et de découvrir des patterns impossibles à détecter avec l\'IA classique. Cette synergie promet une révolution dans l\'intelligence artificielle.'
        },
        security: {
            title: 'Cryptographie & Sécurité',
            icon: '🔐',
            description: 'La cryptographie quantique offre une sécurité théoriquement inviolable grâce aux lois de la physique quantique, révolutionnant la protection des données.',
            stats: {
                'Sécurité': '100% garantie',
                'Détection d\'intrusion': 'Instantanée',
                'Clés de chiffrement': 'Inviolables',
                'Vitesse de chiffrement': '+1000%'
            },
            details: 'La distribution quantique de clés (QKD) utilise les propriétés quantiques pour créer des canaux de communication absolument sécurisés. Toute tentative d\'interception modifie l\'état quantique et est immédiatement détectée.'
        },
        energy: {
            title: 'Énergie & Matériaux',
            icon: '⚡',
            description: 'La simulation quantique permet de concevoir de nouveaux matériaux avec des propriétés sur mesure, révolutionnant l\'efficacité énergétique et le stockage.',
            stats: {
                'Efficacité énergétique': '+50%',
                'Nouveaux matériaux': '1000+ par an',
                'Coût de R&D': '-70%',
                'Temps de développement': '-80%'
            },
            details: 'Les ordinateurs quantiques peuvent simuler le comportement des électrons dans les matériaux, permettant la conception de supraconducteurs à température ambiante, de batteries ultra-efficaces et de panneaux solaires révolutionnaires.'
        },
        logistics: {
            title: 'Logistique & Transport',
            icon: '🚚',
            description: 'L\'optimisation quantique résout des problèmes logistiques complexes impliquant des milliers de variables, transformant la gestion des chaînes d\'approvisionnement.',
            stats: {
                'Réduction des coûts': '-30%',
                'Optimisation des routes': '+500%',
                'Temps de livraison': '-40%',
                'Émissions CO2': '-25%'
            },
            details: 'Les algorithmes quantiques excellent dans la résolution du problème du voyageur de commerce à grande échelle, optimisant simultanément les routes, les stocks, et les ressources pour des réseaux logistiques globaux.'
        }
    };
}

function exploreApplication(field) {
    const data = window.applicationData[field];
    if (!data) return;
    
    const diveSection = document.querySelector('.deep-dive-section');
    const diveTitle = document.getElementById('dive-title');
    const diveSubtitle = document.getElementById('dive-subtitle');
    const diveDetails = document.getElementById('dive-details');
    
    // Update title and subtitle
    diveTitle.textContent = data.title;
    diveSubtitle.textContent = 'Impact détaillé et implications futures';
    
    // Create detailed content
    diveDetails.innerHTML = `
        <div class="detail-header">
            <div class="detail-icon">${data.icon}</div>
            <h3 class="detail-title">${data.title}</h3>
        </div>
        <div class="detail-content">
            <div class="detail-text">
                <p>${data.description}</p>
                <p>${data.details}</p>
            </div>
            <div class="detail-stats">
                <h4 style="color: #64ffda; margin-bottom: 1.5rem; text-align: center;">Métriques d'Impact</h4>
                <div class="stat-grid">
                    ${Object.entries(data.stats).map(([key, value]) => `
                        <div class="stat-box">
                            <span class="value">${value}</span>
                            <span class="label">${key}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Show the details section
    diveDetails.style.display = 'block';
    
    // Scroll to the section
    diveSection.scrollIntoView({ behavior: 'smooth' });
    
    // Highlight the selected application card
    const cards = document.querySelectorAll('.application-card');
    cards.forEach(card => card.classList.remove('selected'));
    
    const selectedCard = document.querySelector(`[data-field="${field}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
}

// Timeline Animation
function initializeTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate the marker
                const marker = entry.target.querySelector('.timeline-marker');
                if (marker) {
                    marker.style.transform = 'translateX(-50%) scale(1.2)';
                    setTimeout(() => {
                        marker.style.transform = 'translateX(-50%) scale(1)';
                    }, 300);
                }
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Company Cards
function initializeCompanyCards() {
    const companyCards = document.querySelectorAll('.company-card');
    
    companyCards.forEach(card => {
        card.addEventListener('click', () => {
            const company = card.dataset.company;
            showCompanyDetails(company);
        });
    });
}

function showCompanyDetails(company) {
    const companyInfo = {
        ibm: {
            name: 'IBM Quantum',
            description: 'IBM est un pionnier de l\'informatique quantique avec plus de 20 ordinateurs quantiques accessibles via le cloud.',
            achievements: ['Premier ordinateur quantique commercial', 'Plus de 1000 qubits', 'Réseau mondial de partenaires'],
            website: 'https://quantum-computing.ibm.com/'
        },
        google: {
            name: 'Google Quantum AI',
            description: 'Google a démontré la suprématie quantique en 2019 avec son processeur Sycamore.',
            achievements: ['Suprématie quantique démontrée', 'Processeur Sycamore 70 qubits', 'Recherche en correction d\'erreurs'],
            website: 'https://quantumai.google/'
        },
        microsoft: {
            name: 'Microsoft Azure Quantum',
            description: 'Microsoft développe une approche unique avec les qubits topologiques et une plateforme cloud complète.',
            achievements: ['Plateforme Azure Quantum', 'Langage de programmation Q#', 'Qubits topologiques'],
            website: 'https://azure.microsoft.com/en-us/services/quantum/'
        },
        amazon: {
            name: 'Amazon Braket',
            description: 'Amazon propose un service cloud quantique donnant accès à différents types d\'ordinateurs quantiques.',
            achievements: ['Service cloud multi-hardware', 'Simulateurs quantiques', 'Centre de recherche quantique'],
            website: 'https://aws.amazon.com/braket/'
        }
    };
    
    const info = companyInfo[company];
    if (!info) return;
    
    // Create modal or detailed view
    const modal = document.createElement('div');
    modal.className = 'company-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${info.name}</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <p>${info.description}</p>
                <h4>Réalisations clés :</h4>
                <ul>
                    ${info.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                </ul>
                <a href="${info.website}" target="_blank" class="company-link">Visiter le site officiel</a>
            </div>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: #1a1a2e;
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        border: 1px solid rgba(100, 255, 218, 0.3);
        color: #ffffff;
    `;
    
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #64ffda;
        font-size: 1.5rem;
        cursor: pointer;
        float: right;
    `;
    
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}

// General Animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all major sections
    const sections = document.querySelectorAll('.applications-section, .companies-section, .next-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add hover effects to application cards
    const applicationCards = document.querySelectorAll('.application-card');
    applicationCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.app-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.app-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
    
    // Animate stats on scroll
    animateStatsOnScroll();
}

function animateStatsOnScroll() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element) {
    const text = element.textContent;
    const number = parseInt(text.replace(/\D/g, ''));
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = number / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        element.textContent = text.replace(number.toString(), Math.floor(current).toString());
    }, duration / steps);
}

// Performance optimization
function optimizeAnimations() {
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        const style = document.createElement('style');
        style.textContent = `
            * {
                animation-duration: 0.5s !important;
                transition-duration: 0.3s !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize optimizations
optimizeAnimations();

// Add CSS for selected application card
// Global function declaration for onclick handlers
window.exploreApplication = exploreApplication;

const style = document.createElement('style');
style.textContent = `
    .application-card.selected {
        border-color: rgba(100, 255, 218, 0.5) !important;
        box-shadow: 0 25px 50px rgba(100, 255, 218, 0.2) !important;
        transform: translateY(-5px) !important;
    }

    .application-card.selected::before {
        opacity: 1 !important;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);