// Fondations Page Interactive Elements

document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializeQubitCalculator();
    initializeEntanglementDemo();
    initializeMeasurementDemo();
    initializeAnimations();
});

// Tab System
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            // Trigger animations for the active tab
            triggerTabAnimations(targetTab);
        });
    });
    
    // Initialize first tab
    if (tabButtons.length > 0) {
        tabButtons[0].click();
    }
}

// Qubit Calculator for Superposition Tab
function initializeQubitCalculator() {
    const slider = document.getElementById('qubit-slider');
    const valueDisplay = document.getElementById('qubit-value');
    const combinationsDisplay = document.getElementById('combinations-count');
    const coinButton = document.getElementById('measure-coin');
    const coinResult = document.getElementById('coin-result');
    const spinningCoin = document.getElementById('spinning-coin');
    
    if (!slider) return;
    
    function updateCalculation() {
        const qubits = parseInt(slider.value);
        const combinations = Math.pow(2, qubits);
        
        valueDisplay.textContent = qubits;
        combinationsDisplay.textContent = combinations.toLocaleString();
        
        // Add visual feedback
        combinationsDisplay.style.transform = 'scale(1.1)';
        setTimeout(() => {
            combinationsDisplay.style.transform = 'scale(1)';
        }, 200);
    }
    
    function measureCoin() {
        if (!coinButton || !coinResult || !spinningCoin) return;
        
        // Stop spinning animation
        spinningCoin.style.animationPlayState = 'paused';
        
        // Simulate measurement
        const result = Math.random() < 0.5 ? 'PILE' : 'FACE';
        
        // Show result
        coinResult.textContent = `Résultat: ${result}`;
        coinResult.style.opacity = '1';
        
        // Update button
        coinButton.textContent = 'Remettre en superposition';
        coinButton.onclick = resetCoin;
    }
    
    function resetCoin() {
        if (!coinButton || !coinResult || !spinningCoin) return;
        
        // Restart spinning animation
        spinningCoin.style.animationPlayState = 'running';
        
        // Hide result
        coinResult.style.opacity = '0';
        
        // Update button
        coinButton.textContent = 'Mesurer l\'état';
        coinButton.onclick = measureCoin;
    }
    
    slider.addEventListener('input', updateCalculation);
    if (coinButton) {
        coinButton.addEventListener('click', measureCoin);
    }
    updateCalculation(); // Initialize
}

// Entanglement Demonstration
function initializeEntanglementDemo() {
    const particles = document.querySelectorAll('.particle-core');
    const stateDisplays = document.querySelectorAll('.particle-state');
    const measureButton = document.getElementById('measure-entangled');
    const resultDisplay = document.getElementById('entanglement-result');
    
    if (particles.length < 2) return;
    
    let isEntangled = true;
    let currentStates = ['?', '?'];
    
    function measureParticle(particleIndex) {
        if (!isEntangled) return;
        
        // Random measurement
        const state = Math.random() < 0.5 ? '0' : '1';
        const entangledState = state === '0' ? '1' : '0';
        
        currentStates[particleIndex] = state;
        currentStates[1 - particleIndex] = entangledState;
        
        // Update displays with animation
        stateDisplays.forEach((display, index) => {
            display.style.transform = 'scale(0)';
            setTimeout(() => {
                display.textContent = currentStates[index];
                display.style.transform = 'scale(1)';
            }, 200);
        });
        
        // Add measurement effect
        particles.forEach(particle => {
            particle.style.animation = 'none';
            particle.offsetHeight; // Trigger reflow
            particle.style.animation = 'measurement-flash 0.5s ease-out';
        });
        
        // Update result display
        if (resultDisplay) {
            resultDisplay.textContent = `Qubit A: ${currentStates[0]}, Qubit B: ${currentStates[1]} (Intriqués!)`;
            resultDisplay.style.opacity = '1';
        }
        
        // Update button
        if (measureButton) {
            measureButton.textContent = 'Réinitialiser';
            measureButton.onclick = resetEntanglement;
        }
        
        isEntangled = false;
    }
    
    function resetEntanglement() {
        currentStates = ['?', '?'];
        isEntangled = true;
        
        stateDisplays.forEach((display, index) => {
            display.style.transform = 'scale(0)';
            setTimeout(() => {
                display.textContent = '?';
                display.style.transform = 'scale(1)';
            }, 200);
        });
        
        particles.forEach(particle => {
            particle.style.animation = 'particle-pulse 2s ease-in-out infinite';
        });
        
        // Reset result display
        if (resultDisplay) {
            resultDisplay.style.opacity = '0';
        }
        
        // Reset button
        if (measureButton) {
            measureButton.textContent = 'Mesurer le Qubit A';
            measureButton.onclick = () => measureParticle(0);
        }
    }
    
    // Add click handlers
    particles.forEach((particle, index) => {
        particle.addEventListener('click', () => measureParticle(index));
        particle.style.cursor = 'pointer';
        particle.title = 'Cliquez pour mesurer cette particule';
    });
    
    // Add button handler
    if (measureButton) {
        measureButton.addEventListener('click', () => measureParticle(0));
    }
    
    // Add CSS for measurement flash
    const style = document.createElement('style');
    style.textContent = `
        @keyframes measurement-flash {
            0% { box-shadow: 0 0 20px rgba(100, 255, 218, 0.3); }
            50% { box-shadow: 0 0 50px rgba(255, 255, 255, 0.8); }
            100% { box-shadow: 0 0 20px rgba(100, 255, 218, 0.3); }
        }
    `;
    document.head.appendChild(style);
}

// Measurement Demonstration
function initializeMeasurementDemo() {
    const measureButton = document.getElementById('perform-measurement');
    const resultValue = document.getElementById('measured-value');
    const resultDisplay = document.querySelector('.result-display');
    const quantumState = document.getElementById('quantum-state');
    const probabilityBars = document.querySelectorAll('.prob-fill');
    const probabilityValues = document.querySelectorAll('.prob-value');
    const historyList = document.getElementById('history-list');
    
    if (!measureButton) return;
    
    let measurements = [];
    let isInSuperposition = true;
    
    function performMeasurement() {
        if (!isInSuperposition) {
            resetToSuperposition();
            return;
        }
        
        // Simulate quantum measurement
        const result = Math.random() < 0.5 ? '0' : '1';
        measurements.push(result);
        
        // Keep only last 10 measurements
        if (measurements.length > 10) {
            measurements.shift();
        }
        
        // Animate collapse
        animateCollapse(result);
        
        // Update statistics
        updateStatistics();
        
        // Update history
        updateHistory();
        
        isInSuperposition = false;
        measureButton.textContent = 'Réinitialiser';
    }
    
    function animateCollapse(result) {
        // Add collapse animation to quantum state
        quantumState.style.transform = 'scale(0.8)';
        quantumState.style.opacity = '0.5';
        
        setTimeout(() => {
            // Show classical result
            resultValue.textContent = result;
            resultValue.classList.add('measured');
            resultDisplay.classList.add('measured');
            
            // Reset quantum state visual
            quantumState.style.transform = 'scale(1)';
            quantumState.style.opacity = '1';
        }, 500);
    }
    
    function resetToSuperposition() {
        resultValue.textContent = '?';
        resultValue.classList.remove('measured');
        resultDisplay.classList.remove('measured');
        
        isInSuperposition = true;
        measureButton.textContent = 'Effectuer une Mesure';
    }
    
    function updateStatistics() {
        if (measurements.length === 0) return;
        
        const zeros = measurements.filter(m => m === '0').length;
        const ones = measurements.filter(m => m === '1').length;
        const total = measurements.length;
        
        const zeroPercent = (zeros / total) * 100;
        const onePercent = (ones / total) * 100;
        
        // Update probability bars
        if (probabilityBars.length >= 2) {
            probabilityBars[0].style.width = `${zeroPercent}%`;
            probabilityBars[1].style.width = `${onePercent}%`;
        }
        
        // Update probability values
        if (probabilityValues.length >= 2) {
            probabilityValues[0].textContent = `${zeroPercent.toFixed(1)}%`;
            probabilityValues[1].textContent = `${onePercent.toFixed(1)}%`;
        }
    }
    
    function updateHistory() {
        if (!historyList) return;
        
        historyList.innerHTML = '';
        measurements.slice(-8).forEach(measurement => {
            const item = document.createElement('span');
            item.className = 'history-item';
            item.textContent = measurement;
            historyList.appendChild(item);
        });
    }
    
    measureButton.addEventListener('click', performMeasurement);
    
    // Initialize with empty state
    updateStatistics();
}

// Tab-specific animations
function triggerTabAnimations(tabId) {
    const tab = document.getElementById(tabId);
    if (!tab) return;
    
    switch(tabId) {
        case 'superposition':
            animateSpinningCoin();
            break;
        case 'intrication':
            animateEntangledParticles();
            break;
        case 'mesure':
            animateQuantumState();
            break;
    }
}

function animateSpinningCoin() {
    const coin = document.querySelector('.spinning-coin');
    if (!coin) return;
    
    // Reset and restart animation
    coin.style.animation = 'none';
    coin.offsetHeight; // Trigger reflow
    coin.style.animation = 'coin-spin 2s linear infinite';
}

function animateEntangledParticles() {
    const particles = document.querySelectorAll('.particle-core');
    const energyPulse = document.querySelector('.energy-pulse');
    
    particles.forEach(particle => {
        particle.style.animation = 'none';
        particle.offsetHeight; // Trigger reflow
        particle.style.animation = 'particle-pulse 2s ease-in-out infinite';
    });
    
    if (energyPulse) {
        energyPulse.style.animation = 'none';
        energyPulse.offsetHeight; // Trigger reflow
        energyPulse.style.animation = 'energy-travel 2s ease-in-out infinite';
    }
}

function animateQuantumState() {
    const stateCloud = document.querySelector('.state-cloud');
    const probabilityWave = document.querySelector('.probability-wave');
    
    if (stateCloud) {
        stateCloud.style.animation = 'none';
        stateCloud.offsetHeight; // Trigger reflow
        stateCloud.style.animation = 'cloud-float 3s ease-in-out infinite';
    }
    
    if (probabilityWave) {
        probabilityWave.style.animation = 'none';
        probabilityWave.offsetHeight; // Trigger reflow
        probabilityWave.style.animation = 'wave-pulse 2s ease-in-out infinite';
    }
}

// General animations and effects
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
    const sections = document.querySelectorAll('.comparison-table-section, .concepts-section, .next-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add hover effects to interactive elements
    addHoverEffects();
}

function addHoverEffects() {
    // Table rows hover effect
    const tableRows = document.querySelectorAll('.table-row');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.background = 'rgba(100, 255, 218, 0.05)';
        });
        
        row.addEventListener('mouseleave', () => {
            row.style.background = '';
        });
    });
    
    // Concept cards hover effect
    const conceptCards = document.querySelectorAll('.concept-analogy');
    conceptCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-2px)';
            card.style.boxShadow = '0 10px 30px rgba(100, 255, 218, 0.1)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
        });
    });
}

// Keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        // Ensure focus is visible on interactive elements
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('tab-button') || 
            focusedElement.classList.contains('measure-button') ||
            focusedElement.classList.contains('particle-core')) {
            focusedElement.style.outline = '2px solid var(--accent-primary)';
            focusedElement.style.outlineOffset = '2px';
        }
    }
    
    // Allow Enter key to activate buttons
    if (e.key === 'Enter') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('tab-button') ||
            focusedElement.classList.contains('measure-button') ||
            focusedElement.classList.contains('particle-core')) {
            focusedElement.click();
        }
    }
});

// Remove focus outline when clicking
document.addEventListener('click', (e) => {
    if (e.target.style.outline) {
        e.target.style.outline = '';
        e.target.style.outlineOffset = '';
    }
});

// Performance optimization for animations
function optimizeAnimations() {
    // Reduce animations on low-performance devices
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

// Initialize performance optimizations
optimizeAnimations();