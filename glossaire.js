// Glossaire Page JavaScript

// Glossary data
const glossaryData = [
    {
        id: 'qubit',
        name: 'Qubit',
        category: 'Fondamentaux',
        level: 'beginner',
        definition: 'Unité fondamentale d\'information quantique, équivalent quantique du bit classique.',
        fullDefinition: 'Un qubit (quantum bit) est l\'unité fondamentale d\'information quantique. Contrairement à un bit classique qui ne peut être que 0 ou 1, un qubit peut exister dans une superposition de ces deux états, permettant des calculs parallèles massifs.',
        examples: [
            'Un électron avec spin up (|0⟩) ou spin down (|1⟩)',
            'Un photon polarisé horizontalement ou verticalement',
            'Un atome dans son état fondamental ou excité'
        ]
    },
    {
        id: 'superposition',
        name: 'Superposition',
        category: 'Phénomènes',
        level: 'beginner',
        definition: 'Capacité d\'un système quantique à exister dans plusieurs états simultanément.',
        fullDefinition: 'La superposition quantique est le principe selon lequel un système quantique peut exister dans une combinaison linéaire de plusieurs états de base simultanément. Cette propriété est fondamentale pour la puissance de calcul quantique.',
        examples: [
            'Chat de Schrödinger (vivant ET mort)',
            'Qubit en état |+⟩ = (|0⟩ + |1⟩)/√2',
            'Interférences dans l\'expérience des fentes de Young'
        ]
    },
    {
        id: 'intrication',
        name: 'Intrication',
        category: 'Phénomènes',
        level: 'intermediate',
        definition: 'Corrélation quantique entre particules, indépendamment de la distance.',
        fullDefinition: 'L\'intrication quantique est un phénomène où deux ou plusieurs particules deviennent corrélées de telle manière que l\'état quantique de chaque particule ne peut être décrit indépendamment, même lorsqu\'elles sont séparées par de grandes distances.',
        examples: [
            'Paires de photons intriqués d\'Einstein-Podolsky-Rosen',
            'États de Bell |Φ+⟩ = (|00⟩ + |11⟩)/√2',
            'Téléportation quantique'
        ]
    },
    {
        id: 'decoherence',
        name: 'Décohérence',
        category: 'Défis',
        level: 'intermediate',
        definition: 'Perte des propriétés quantiques due à l\'interaction avec l\'environnement.',
        fullDefinition: 'La décohérence est le processus par lequel un système quantique perd ses propriétés quantiques (superposition, intrication) en raison de son interaction inévitable avec l\'environnement. C\'est l\'un des principaux défis de l\'informatique quantique.',
        examples: [
            'Temps de cohérence des qubits supraconducteurs (~100 μs)',
            'Bruit thermique dans les processeurs quantiques',
            'Vibrations mécaniques affectant les qubits'
        ]
    },
    {
        id: 'algorithme-grover',
        name: 'Algorithme de Grover',
        category: 'Algorithmes',
        level: 'advanced',
        definition: 'Algorithme quantique pour la recherche dans une base de données non triée.',
        fullDefinition: 'L\'algorithme de Grover est un algorithme quantique qui permet de rechercher un élément spécifique dans une base de données non triée en O(√N) opérations, offrant un avantage quadratique par rapport aux algorithmes classiques.',
        examples: [
            'Recherche dans une base de données de N éléments',
            'Inversion de fonctions cryptographiques',
            'Optimisation combinatoire'
        ]
    },
    {
        id: 'algorithme-shor',
        name: 'Algorithme de Shor',
        category: 'Algorithmes',
        level: 'advanced',
        definition: 'Algorithme quantique pour la factorisation d\'entiers en temps polynomial.',
        fullDefinition: 'L\'algorithme de Shor est un algorithme quantique capable de factoriser efficacement de grands entiers, menaçant ainsi la sécurité des systèmes cryptographiques actuels basés sur la difficulté de la factorisation.',
        examples: [
            'Factorisation de RSA-2048',
            'Cassage de la cryptographie à clé publique',
            'Recherche de période dans les groupes'
        ]
    },
    {
        id: 'porte-hadamard',
        name: 'Porte de Hadamard',
        category: 'Portes',
        level: 'intermediate',
        definition: 'Porte quantique créant une superposition équiprobable.',
        fullDefinition: 'La porte de Hadamard est une porte quantique fondamentale qui transforme l\'état de base |0⟩ en superposition (|0⟩ + |1⟩)/√2 et |1⟩ en (|0⟩ - |1⟩)/√2.',
        examples: [
            'H|0⟩ = (|0⟩ + |1⟩)/√2',
            'Création d\'états de superposition',
            'Transformée de Fourier quantique'
        ]
    },
    {
        id: 'porte-cnot',
        name: 'Porte CNOT',
        category: 'Portes',
        level: 'intermediate',
        definition: 'Porte quantique à deux qubits pour créer de l\'intrication.',
        fullDefinition: 'La porte CNOT (Controlled-NOT) est une porte quantique à deux qubits qui applique une opération NOT sur le qubit cible si le qubit de contrôle est dans l\'état |1⟩.',
        examples: [
            'CNOT|00⟩ = |00⟩, CNOT|10⟩ = |11⟩',
            'Création d\'états intriqués de Bell',
            'Correction d\'erreurs quantiques'
        ]
    },
    {
        id: 'suprematie-quantique',
        name: 'Suprématie Quantique',
        category: 'Concepts',
        level: 'advanced',
        definition: 'Capacité d\'un ordinateur quantique à surpasser les ordinateurs classiques.',
        fullDefinition: 'La suprématie quantique désigne le point où un ordinateur quantique peut effectuer un calcul qu\'aucun ordinateur classique ne peut réaliser dans un temps raisonnable.',
        examples: [
            'Sycamore de Google (2019)',
            'Échantillonnage de circuits aléatoires',
            'Problème de l\'échantillonnage de bosons'
        ]
    },
    {
        id: 'correction-erreurs',
        name: 'Correction d\'Erreurs Quantiques',
        category: 'Techniques',
        level: 'advanced',
        definition: 'Méthodes pour protéger l\'information quantique contre les erreurs.',
        fullDefinition: 'La correction d\'erreurs quantiques utilise des codes quantiques pour détecter et corriger les erreurs sans mesurer directement l\'état quantique, préservant ainsi les propriétés quantiques.',
        examples: [
            'Code de Shor à 9 qubits',
            'Codes de surface topologiques',
            'Syndrome de mesure'
        ]
    }
];

// DOM elements
let searchInput, searchSuggestions, categoryFilters, alphabetNav, termsGrid, termModal;
let currentFilter = 'all';
let currentLetter = 'all';
let searchTimeout;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    setupAnimations();
    displayTerms(glossaryData);
    updateStats();
    animateFloatingTerms();
});

function initializeElements() {
    searchInput = document.getElementById('search-input');
    searchSuggestions = document.getElementById('search-suggestions');
    categoryFilters = document.querySelectorAll('.filter-btn');
    alphabetNav = document.querySelectorAll('.letter-btn');
    termsGrid = document.getElementById('terms-grid');
    termModal = document.getElementById('term-modal');
}

function setupEventListeners() {
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', showSuggestions);
        searchInput.addEventListener('blur', hideSuggestions);
    }

    // Category filters
    categoryFilters.forEach(btn => {
        btn.addEventListener('click', () => handleCategoryFilter(btn.dataset.category));
    });

    // Alphabet navigation
    alphabetNav.forEach(btn => {
        btn.addEventListener('click', () => handleLetterFilter(btn.dataset.letter));
    });

    // Modal close
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboard);

    // Learning path buttons
    const levelBtns = document.querySelectorAll('.level-btn');
    levelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const level = btn.dataset.level;
            handleCategoryFilter('all');
            filterByLevel(level);
        });
    });

    // Floating terms click
    const floatingTerms = document.querySelectorAll('.floating-term');
    floatingTerms.forEach(term => {
        term.addEventListener('click', () => {
            const termName = term.textContent.toLowerCase();
            searchInput.value = termName;
            handleSearch();
            scrollToTerms();
        });
    });
}

function handleSearch() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const query = searchInput.value.toLowerCase().trim();
        
        if (query.length === 0) {
            displayTerms(getFilteredTerms());
            hideSuggestions();
            return;
        }

        const filteredTerms = glossaryData.filter(term => 
            term.name.toLowerCase().includes(query) ||
            term.definition.toLowerCase().includes(query) ||
            term.category.toLowerCase().includes(query)
        );

        displayTerms(filteredTerms);
        updateSuggestions(query);
    }, 300);
}

function updateSuggestions(query) {
    if (!searchSuggestions || query.length < 2) {
        hideSuggestions();
        return;
    }

    const suggestions = glossaryData
        .filter(term => term.name.toLowerCase().includes(query))
        .slice(0, 5);

    if (suggestions.length === 0) {
        hideSuggestions();
        return;
    }

    searchSuggestions.innerHTML = suggestions.map(term => `
        <div class="suggestion-item" onclick="selectSuggestion('${term.name}')">
            <div class="suggestion-term">${term.name}</div>
            <div class="suggestion-definition">${term.definition}</div>
        </div>
    `).join('');

    showSuggestions();
}

function selectSuggestion(termName) {
    searchInput.value = termName;
    hideSuggestions();
    handleSearch();
}

function showSuggestions() {
    if (searchSuggestions) {
        searchSuggestions.style.display = 'block';
    }
}

function hideSuggestions() {
    setTimeout(() => {
        if (searchSuggestions) {
            searchSuggestions.style.display = 'none';
        }
    }, 200);
}

function handleCategoryFilter(category) {
    currentFilter = category;
    
    // Update active filter button
    categoryFilters.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });

    displayTerms(getFilteredTerms());
}

function handleLetterFilter(letter) {
    currentLetter = letter;
    
    // Update active letter button
    alphabetNav.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.letter === letter);
    });

    displayTerms(getFilteredTerms());
}

function filterByLevel(level) {
    const levelTerms = glossaryData.filter(term => term.level === level);
    displayTerms(levelTerms);
    
    // Scroll to terms section
    scrollToTerms();
}

function getFilteredTerms() {
    let filtered = glossaryData;

    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(term => 
            term.category.toLowerCase() === currentFilter.toLowerCase()
        );
    }

    // Filter by letter
    if (currentLetter !== 'all') {
        filtered = filtered.filter(term => 
            term.name.charAt(0).toLowerCase() === currentLetter.toLowerCase()
        );
    }

    // Filter by search query
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    if (query) {
        filtered = filtered.filter(term => 
            term.name.toLowerCase().includes(query) ||
            term.definition.toLowerCase().includes(query) ||
            term.category.toLowerCase().includes(query)
        );
    }

    return filtered;
}

function displayTerms(terms) {
    if (!termsGrid) return;

    if (terms.length === 0) {
        termsGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🔍</div>
                <h3>Aucun terme trouvé</h3>
                <p>Essayez de modifier vos critères de recherche ou de filtrage.</p>
            </div>
        `;
        return;
    }

    termsGrid.innerHTML = terms.map(term => `
        <div class="term-card" onclick="openTermModal('${term.id}')" data-aos="fade-up">
            <div class="term-header">
                <h3 class="term-name">${term.name}</h3>
                <span class="term-category">${term.category}</span>
            </div>
            <p class="term-definition">${term.definition}</p>
            <div class="term-footer">
                <div class="term-level">
                    <span class="level-indicator ${term.level}"></span>
                    <span>${getLevelText(term.level)}</span>
                </div>
                <button class="read-more-btn">En savoir plus</button>
            </div>
        </div>
    `).join('');

    // Trigger animations
    animateTermCards();
}

function getLevelText(level) {
    const levels = {
        'beginner': 'Débutant',
        'intermediate': 'Intermédiaire',
        'advanced': 'Avancé'
    };
    return levels[level] || level;
}

function openTermModal(termId) {
    const term = glossaryData.find(t => t.id === termId);
    if (!term || !termModal) return;

    const modalBody = termModal.querySelector('.modal-body');
    modalBody.innerHTML = `
        <h2 class="modal-term-name">${term.name}</h2>
        <div class="modal-term-meta">
            <span class="modal-term-category">${term.category}</span>
            <span class="modal-term-level">${getLevelText(term.level)}</span>
        </div>
        <div class="modal-term-definition">${term.fullDefinition}</div>
        <div class="modal-term-examples">
            <h4>Exemples :</h4>
            <ul>
                ${term.examples.map(example => `<li>${example}</li>`).join('')}
            </ul>
        </div>
    `;

    termModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (termModal) {
        termModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function handleKeyboard(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
    
    if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        if (searchInput) {
            searchInput.focus();
        }
    }
}

function updateStats() {
    const stats = {
        total: glossaryData.length,
        categories: [...new Set(glossaryData.map(term => term.category))].length,
        levels: [...new Set(glossaryData.map(term => term.level))].length
    };

    // Update stat numbers with animation
    animateStatNumbers(stats);
}

function animateStatNumbers(stats) {
    const statElements = document.querySelectorAll('.stat-number');
    const values = [stats.total, stats.categories, stats.levels];
    
    statElements.forEach((element, index) => {
        if (values[index]) {
            animateNumber(element, 0, values[index], 2000);
        }
    });
}

function animateNumber(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * easeOutCubic(progress));
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

function animateFloatingTerms() {
    const floatingTerms = document.querySelectorAll('.floating-term');
    
    floatingTerms.forEach((term, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = (Math.random() - 0.5) * 20;
            const randomY = (Math.random() - 0.5) * 20;
            
            term.style.transform = `translate(${randomX}px, ${randomY}px)`;
        }, 3000 + index * 500);
    });
}

function animateTermCards() {
    const cards = document.querySelectorAll('.term-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function scrollToTerms() {
    const termsSection = document.querySelector('.glossary-section');
    if (termsSection) {
        termsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function setupAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animate children with delay
                const children = entry.target.querySelectorAll('.reference-card, .level-card, .filter-btn, .letter-btn');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-in');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('.filter-section, .glossary-section, .quick-reference-section, .learning-path-section, .cta-section');
    sections.forEach(section => observer.observe(section));

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .filter-section, .glossary-section, .quick-reference-section, .learning-path-section, .cta-section {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }
        
        .filter-section.animate-in, .glossary-section.animate-in, .quick-reference-section.animate-in, .learning-path-section.animate-in, .cta-section.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .reference-card, .level-card, .filter-btn, .letter-btn {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s ease;
        }
        
        .reference-card.animate-in, .level-card.animate-in, .filter-btn.animate-in, .letter-btn.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Performance optimization for low-end devices
function optimizeForPerformance() {
    const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
    
    if (isLowEndDevice) {
        // Reduce animation complexity
        document.documentElement.style.setProperty('--animation-duration', '0.3s');
        
        // Disable some animations
        const style = document.createElement('style');
        style.textContent = `
            .floating-term {
                animation: none !important;
            }
            .term-card::before {
                display: none !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizeForPerformance);

// Export functions for external use
// Global function declarations for onclick handlers
window.performSearch = function() {
    handleSearch();
};

window.filterByCategory = function(category) {
    handleCategoryFilter(category);
};

window.filterByLetter = function(letter) {
    handleLetterFilter(letter);
};

window.openTermModal = function(termId) {
    openTermModal(termId);
};

window.closeTermModal = function() {
    closeModal();
};

window.selectSuggestion = function(termName) {
    selectSuggestion(termName);
};

window.filterByLevel = function(level) {
    filterByLevel(level);
};

window.GlossaireApp = {
    openTermModal,
    closeModal,
    handleSearch,
    handleCategoryFilter,
    handleLetterFilter,
    filterByLevel
};