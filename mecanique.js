// Mécanique Page Interactive Elements

document.addEventListener('DOMContentLoaded', function() {
    initializeGateDemonstrations();
    initializeCircuitBuilder();
    initializeAlgorithmDemos();
    initializeAnimations();
});

// Gate Demonstrations
function initializeGateDemonstrations() {
    // Initialize gate states
    const gates = {
        'pauli-x': { input: '|0⟩', output: '|1⟩' },
        'hadamard': { input: '|0⟩', output: '|+⟩' },
        'cnot': { 
            controlInput: '|0⟩', 
            targetInput: '|0⟩',
            controlOutput: '|0⟩',
            targetOutput: '|0⟩'
        }
    };
    
    // Set initial states
    updateGateDisplays();
}

function demonstrateGate(gateType) {
    const card = document.querySelector(`[data-gate="${gateType}"]`);
    if (!card) return;
    
    // Add demonstration animation
    card.style.transform = 'scale(1.02)';
    card.style.boxShadow = '0 25px 50px rgba(100, 255, 218, 0.2)';
    
    switch(gateType) {
        case 'pauli-x':
            demonstratePauliX();
            break;
        case 'hadamard':
            demonstrateHadamard();
            break;
        case 'cnot':
            demonstrateCNOT();
            break;
    }
    
    // Reset card animation
    setTimeout(() => {
        card.style.transform = '';
        card.style.boxShadow = '';
    }, 1000);
}

function demonstratePauliX() {
    const input = document.getElementById('pauli-x-input');
    const output = document.getElementById('pauli-x-output');
    const gateSymbol = input.parentElement.querySelector('.gate-symbol');
    
    // Animate gate operation
    gateSymbol.style.transform = 'scale(1.2) rotate(180deg)';
    gateSymbol.style.boxShadow = '0 0 30px rgba(239, 68, 68, 0.6)';
    
    // Toggle states
    const currentInput = input.textContent;
    const newInput = currentInput === '|0⟩' ? '|1⟩' : '|0⟩';
    const newOutput = currentInput === '|0⟩' ? '|0⟩' : '|1⟩';
    
    setTimeout(() => {
        input.textContent = newInput;
        output.textContent = newOutput;
        
        // Animate state change
        input.style.transform = 'scale(1.1)';
        output.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            input.style.transform = '';
            output.style.transform = '';
            gateSymbol.style.transform = '';
            gateSymbol.style.boxShadow = '';
        }, 300);
    }, 200);
}

function demonstrateHadamard() {
    const input = document.getElementById('hadamard-input');
    const output = document.getElementById('hadamard-output');
    const gateSymbol = input.parentElement.querySelector('.gate-symbol');
    
    // Animate gate operation
    gateSymbol.style.transform = 'scale(1.2)';
    gateSymbol.style.boxShadow = '0 0 30px rgba(100, 255, 218, 0.6)';
    
    // Toggle between computational and superposition basis
    const currentInput = input.textContent;
    let newInput, newOutput;
    
    if (currentInput === '|0⟩') {
        newInput = '|1⟩';
        newOutput = '|-⟩';
    } else if (currentInput === '|1⟩') {
        newInput = '|+⟩';
        newOutput = '|0⟩';
    } else {
        newInput = '|0⟩';
        newOutput = '|+⟩';
    }
    
    setTimeout(() => {
        input.textContent = newInput;
        output.textContent = newOutput;
        
        // Animate state change with superposition effect
        input.style.transform = 'scale(1.1)';
        output.style.transform = 'scale(1.1)';
        output.style.background = 'linear-gradient(45deg, rgba(100, 255, 218, 0.2), rgba(124, 58, 237, 0.2))';
        
        setTimeout(() => {
            input.style.transform = '';
            output.style.transform = '';
            output.style.background = '';
            gateSymbol.style.transform = '';
            gateSymbol.style.boxShadow = '';
        }, 300);
    }, 200);
}

function demonstrateCNOT() {
    const controlInput = document.getElementById('cnot-control');
    const targetInput = document.getElementById('cnot-target');
    const controlOutput = document.getElementById('cnot-control-out');
    const targetOutput = document.getElementById('cnot-target-out');
    const controlDot = document.querySelector('.control-dot');
    const targetSymbol = document.querySelector('.target-symbol');
    
    // Animate gate operation
    controlDot.style.transform = 'scale(1.3)';
    controlDot.style.boxShadow = '0 0 20px rgba(100, 255, 218, 0.6)';
    targetSymbol.style.transform = 'scale(1.2)';
    targetSymbol.style.boxShadow = '0 0 20px rgba(100, 255, 218, 0.6)';
    
    // Cycle through CNOT truth table
    const currentControl = controlInput.textContent;
    const currentTarget = targetInput.textContent;
    
    let newControl, newTarget, newControlOut, newTargetOut;
    
    if (currentControl === '|0⟩' && currentTarget === '|0⟩') {
        newControl = '|0⟩'; newTarget = '|1⟩';
        newControlOut = '|0⟩'; newTargetOut = '|1⟩';
    } else if (currentControl === '|0⟩' && currentTarget === '|1⟩') {
        newControl = '|1⟩'; newTarget = '|0⟩';
        newControlOut = '|1⟩'; newTargetOut = '|1⟩';
    } else if (currentControl === '|1⟩' && currentTarget === '|0⟩') {
        newControl = '|1⟩'; newTarget = '|1⟩';
        newControlOut = '|1⟩'; newTargetOut = '|0⟩';
    } else {
        newControl = '|0⟩'; newTarget = '|0⟩';
        newControlOut = '|0⟩'; newTargetOut = '|0⟩';
    }
    
    setTimeout(() => {
        controlInput.textContent = newControl;
        targetInput.textContent = newTarget;
        controlOutput.textContent = newControlOut;
        targetOutput.textContent = newTargetOut;
        
        // Animate state changes
        [controlInput, targetInput, controlOutput, targetOutput].forEach(element => {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => element.style.transform = '', 300);
        });
        
        setTimeout(() => {
            controlDot.style.transform = '';
            controlDot.style.boxShadow = '';
            targetSymbol.style.transform = '';
            targetSymbol.style.boxShadow = '';
        }, 300);
    }, 200);
}

function updateGateDisplays() {
    // This function can be used to reset all gate displays to initial states
    document.getElementById('pauli-x-input').textContent = '|0⟩';
    document.getElementById('pauli-x-output').textContent = '|1⟩';
    document.getElementById('hadamard-input').textContent = '|0⟩';
    document.getElementById('hadamard-output').textContent = '|+⟩';
    document.getElementById('cnot-control').textContent = '|0⟩';
    document.getElementById('cnot-target').textContent = '|0⟩';
    document.getElementById('cnot-control-out').textContent = '|0⟩';
    document.getElementById('cnot-target-out').textContent = '|0⟩';
}

// Circuit Builder
function initializeCircuitBuilder() {
    const paletteGates = document.querySelectorAll('.palette-gate');
    const gateSlots = document.querySelectorAll('.gate-slot');
    const runButton = document.getElementById('run-circuit');
    const clearButton = document.getElementById('clear-circuit');
    
    let circuit = {
        0: Array(5).fill(null), // qubit 0 gates
        1: Array(5).fill(null)  // qubit 1 gates
    };
    
    // Drag and drop functionality
    paletteGates.forEach(gate => {
        gate.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', gate.dataset.gateType);
            gate.style.opacity = '0.5';
        });
        
        gate.addEventListener('dragend', (e) => {
            gate.style.opacity = '1';
        });
    });
    
    gateSlots.forEach(slot => {
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });
        
        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });
        
        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('drag-over');
            
            const gateType = e.dataTransfer.getData('text/plain');
            const qubitLine = slot.closest('.qubit-line');
            const qubit = parseInt(qubitLine.dataset.qubit);
            const position = parseInt(slot.dataset.position);
            
            // Add gate to circuit
            circuit[qubit][position] = gateType;
            slot.textContent = gateType;
            slot.classList.add('occupied');
            
            // Add click to remove functionality
            slot.addEventListener('click', () => {
                circuit[qubit][position] = null;
                slot.textContent = '';
                slot.classList.remove('occupied');
            });
        });
    });
    
    // Run circuit simulation
    runButton.addEventListener('click', () => {
        simulateCircuit(circuit);
    });
    
    // Clear circuit
    clearButton.addEventListener('click', () => {
        circuit = {
            0: Array(5).fill(null),
            1: Array(5).fill(null)
        };
        
        gateSlots.forEach(slot => {
            slot.textContent = '';
            slot.classList.remove('occupied');
        });
        
        updateCircuitResults([1, 0, 0, 0]); // Reset to |00⟩ state
    });
    
    // Initialize with |00⟩ state
    updateCircuitResults([1, 0, 0, 0]);
}

function simulateCircuit(circuit) {
    // Simple quantum circuit simulation
    let state = [1, 0, 0, 0]; // |00⟩ state: [|00⟩, |01⟩, |10⟩, |11⟩]
    
    // Apply gates column by column
    for (let position = 0; position < 5; position++) {
        const gate0 = circuit[0][position];
        const gate1 = circuit[1][position];
        
        if (gate0 === 'H') {
            state = applyHadamard(state, 0);
        } else if (gate0 === 'X') {
            state = applyPauliX(state, 0);
        } else if (gate0 === 'Y') {
            state = applyPauliY(state, 0);
        } else if (gate0 === 'Z') {
            state = applyPauliZ(state, 0);
        }
        
        if (gate1 === 'H') {
            state = applyHadamard(state, 1);
        } else if (gate1 === 'X') {
            state = applyPauliX(state, 1);
        } else if (gate1 === 'Y') {
            state = applyPauliY(state, 1);
        } else if (gate1 === 'Z') {
            state = applyPauliZ(state, 1);
        }
        
        // Handle CNOT gates
        if ((gate0 === 'CNOT' && gate1 === 'CNOT') || 
            (gate0 === 'CNOT' || gate1 === 'CNOT')) {
            state = applyCNOT(state);
        }
    }
    
    updateCircuitResults(state);
}

// Quantum gate operations (simplified)
function applyHadamard(state, qubit) {
    const newState = [0, 0, 0, 0];
    const sqrt2 = Math.sqrt(2);
    
    if (qubit === 0) {
        newState[0] = (state[0] + state[2]) / sqrt2;
        newState[1] = (state[1] + state[3]) / sqrt2;
        newState[2] = (state[0] - state[2]) / sqrt2;
        newState[3] = (state[1] - state[3]) / sqrt2;
    } else {
        newState[0] = (state[0] + state[1]) / sqrt2;
        newState[1] = (state[0] - state[1]) / sqrt2;
        newState[2] = (state[2] + state[3]) / sqrt2;
        newState[3] = (state[2] - state[3]) / sqrt2;
    }
    
    return newState;
}

function applyPauliX(state, qubit) {
    const newState = [...state];
    
    if (qubit === 0) {
        [newState[0], newState[2]] = [newState[2], newState[0]];
        [newState[1], newState[3]] = [newState[3], newState[1]];
    } else {
        [newState[0], newState[1]] = [newState[1], newState[0]];
        [newState[2], newState[3]] = [newState[3], newState[2]];
    }
    
    return newState;
}

function applyPauliY(state, qubit) {
    // Simplified Y gate implementation
    return applyPauliX(state, qubit);
}

function applyPauliZ(state, qubit) {
    const newState = [...state];
    
    if (qubit === 0) {
        newState[2] = -newState[2];
        newState[3] = -newState[3];
    } else {
        newState[1] = -newState[1];
        newState[3] = -newState[3];
    }
    
    return newState;
}

function applyCNOT(state) {
    const newState = [...state];
    [newState[2], newState[3]] = [newState[3], newState[2]];
    return newState;
}

function updateCircuitResults(state) {
    const stateVector = document.querySelector('.state-vector');
    const canvas = document.getElementById('probability-canvas');
    
    if (!stateVector || !canvas) return;
    
    // Update state vector display
    const basisStates = ['|00⟩', '|01⟩', '|10⟩', '|11⟩'];
    stateVector.innerHTML = '';
    
    state.forEach((amplitude, index) => {
        if (Math.abs(amplitude) > 0.001) {
            const component = document.createElement('div');
            component.className = 'state-component';
            component.innerHTML = `
                <span class="amplitude">${amplitude.toFixed(3)}</span>
                <span class="basis-state">${basisStates[index]}</span>
            `;
            stateVector.appendChild(component);
        }
    });
    
    // Update probability chart
    drawProbabilityChart(canvas, state);
}

function drawProbabilityChart(canvas, state) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, width, height);
    
    // Calculate probabilities
    const probabilities = state.map(amplitude => amplitude * amplitude);
    const maxProb = Math.max(...probabilities);
    
    // Draw bars
    const barWidth = width / 4;
    const basisStates = ['|00⟩', '|01⟩', '|10⟩', '|11⟩'];
    
    probabilities.forEach((prob, index) => {
        const barHeight = (prob / (maxProb || 1)) * (height - 40);
        const x = index * barWidth + 10;
        const y = height - barHeight - 20;
        
        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#64ffda');
        gradient.addColorStop(1, '#7c3aed');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth - 20, barHeight);
        
        // Draw label
        ctx.fillStyle = '#64ffda';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(basisStates[index], x + (barWidth - 20) / 2, height - 5);
        
        // Draw probability value
        ctx.fillStyle = '#ffffff';
        ctx.font = '10px Inter';
        ctx.fillText((prob * 100).toFixed(1) + '%', x + (barWidth - 20) / 2, y - 5);
    });
}

// Algorithm Demonstrations
function initializeAlgorithmDemos() {
    // Initialize algorithm demo states
    resetAlgorithmDemos();
}

function demonstrateGrover() {
    const searchItems = document.querySelectorAll('.search-item');
    const result = document.getElementById('grover-result');
    
    result.textContent = 'Recherche en cours...';
    
    // Simulate Grover's algorithm iterations
    let iteration = 0;
    const maxIterations = 2; // For 4 items, optimal is ~π/4 * √4 ≈ 1.57
    
    const groverIteration = () => {
        // Highlight all items (amplitude amplification)
        searchItems.forEach(item => {
            item.classList.add('highlighted');
        });
        
        setTimeout(() => {
            // Remove highlight from non-target items
            searchItems.forEach(item => {
                if (item.dataset.target !== 'true') {
                    item.classList.remove('highlighted');
                }
            });
            
            iteration++;
            if (iteration < maxIterations) {
                setTimeout(groverIteration, 800);
            } else {
                // Final measurement
                setTimeout(() => {
                    const targetItem = document.querySelector('[data-target="true"]');
                    searchItems.forEach(item => item.classList.remove('highlighted'));
                    targetItem.classList.add('highlighted');
                    result.textContent = `Élément trouvé en ${maxIterations} itérations ! (vs ${searchItems.length} pour une recherche classique)`;
                }, 500);
            }
        }, 500);
    };
    
    groverIteration();
}

function demonstrateShor() {
    const input = document.getElementById('shor-input');
    const steps = document.querySelectorAll('.step');
    const result = document.getElementById('shor-result');
    
    const number = parseInt(input.value);
    
    if (number < 4) {
        result.textContent = 'Veuillez entrer un nombre ≥ 4';
        return;
    }
    
    result.textContent = 'Factorisation en cours...';
    
    // Animate steps
    steps.forEach((step, index) => {
        setTimeout(() => {
            step.classList.add('active');
            
            if (index === steps.length - 1) {
                // Calculate factors (classical part for demo)
                setTimeout(() => {
                    const factors = findFactors(number);
                    steps.forEach(s => s.classList.remove('active'));
                    
                    if (factors.length > 1) {
                        result.textContent = `${number} = ${factors.join(' × ')}`;
                    } else {
                        result.textContent = `${number} est un nombre premier`;
                    }
                }, 1000);
            }
        }, index * 800);
    });
}

function findFactors(n) {
    const factors = [];
    for (let i = 2; i <= Math.sqrt(n); i++) {
        while (n % i === 0) {
            factors.push(i);
            n = n / i;
        }
    }
    if (n > 1) factors.push(n);
    return factors;
}

function demonstrateTeleportation() {
    const sourceQubit = document.getElementById('source-qubit');
    const destQubit = document.getElementById('dest-qubit');
    const result = document.getElementById('teleport-result');
    const entanglementLine = document.querySelector('.entanglement-line');
    
    result.textContent = 'Téléportation en cours...';
    
    // Step 1: Create entangled pair
    entanglementLine.style.background = 'linear-gradient(90deg, #64ffda, #7c3aed, #64ffda)';
    entanglementLine.style.animation = 'entanglement-pulse 0.5s ease-in-out infinite';
    
    setTimeout(() => {
        // Step 2: Bell measurement at Alice's side
        sourceQubit.style.transform = 'scale(0.8)';
        sourceQubit.style.opacity = '0.5';
        result.textContent = 'Mesure de Bell effectuée...';
        
        setTimeout(() => {
            // Step 3: Classical communication and correction at Bob's side
            destQubit.textContent = sourceQubit.textContent;
            destQubit.style.transform = 'scale(1.2)';
            destQubit.style.boxShadow = '0 0 30px rgba(100, 255, 218, 0.6)';
            
            setTimeout(() => {
                // Reset animations
                sourceQubit.style.transform = '';
                sourceQubit.style.opacity = '';
                destQubit.style.transform = '';
                destQubit.style.boxShadow = '';
                entanglementLine.style.background = '';
                entanglementLine.style.animation = '';
                
                result.textContent = 'Téléportation réussie ! L\'état quantique a été transféré.';
            }, 1000);
        }, 1000);
    }, 1000);
}

function resetAlgorithmDemos() {
    // Reset Grover demo
    const searchItems = document.querySelectorAll('.search-item');
    searchItems.forEach(item => item.classList.remove('highlighted'));
    
    // Reset Shor demo
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => step.classList.remove('active'));
    
    // Reset teleportation demo
    const sourceQubit = document.getElementById('source-qubit');
    const destQubit = document.getElementById('dest-qubit');
    if (sourceQubit) sourceQubit.textContent = '|ψ⟩';
    if (destQubit) destQubit.textContent = '|0⟩';
}

// General animations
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
    const sections = document.querySelectorAll('.gates-section, .circuit-section, .algorithms-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add hover effects
    addHoverEffects();
}

function addHoverEffects() {
    // Gate cards hover effects
    const gateCards = document.querySelectorAll('.gate-card');
    gateCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.gate-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.gate-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
    
    // Algorithm cards hover effects
    const algorithmCards = document.querySelectorAll('.algorithm-card');
    algorithmCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const icon = card.querySelector('.algorithm-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const icon = card.querySelector('.algorithm-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });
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

// Global function declarations for onclick handlers
window.demonstrateGate = demonstrateGate;
window.demonstrateGrover = demonstrateGrover;
window.demonstrateShor = demonstrateShor;
window.demonstrateTeleportation = demonstrateTeleportation;