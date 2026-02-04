// Multiple random grid configurations (15 variations)
const gridConfigurations = [
    [15, 17, 6, 12, 22, 24, 8, 25, 14, 11, 13, 10, 1, 20, 5, 7, 2, 16, 4, 19, 18, 9, 23, 3, 21],
    [3, 19, 7, 21, 10, 15, 1, 24, 6, 18, 9, 22, 13, 5, 17, 2, 14, 8, 20, 11, 25, 4, 16, 12, 23],
    [12, 5, 18, 9, 22, 7, 20, 3, 14, 1, 25, 11, 6, 19, 4, 16, 8, 23, 2, 15, 10, 21, 13, 17, 24],
    [21, 8, 14, 4, 17, 2, 19, 11, 25, 6, 13, 1, 20, 9, 15, 24, 5, 10, 3, 22, 7, 16, 12, 23, 18],
    [6, 23, 11, 1, 19, 14, 7, 22, 16, 3, 25, 9, 18, 4, 12, 5, 21, 2, 13, 8, 20, 15, 10, 24, 17],
    [18, 3, 9, 24, 7, 11, 16, 5, 20, 2, 22, 14, 1, 17, 10, 8, 25, 13, 6, 19, 4, 12, 21, 15, 23],
    [4, 17, 22, 8, 13, 19, 1, 15, 9, 25, 6, 20, 3, 11, 24, 14, 7, 16, 21, 2, 12, 5, 18, 10, 23],
    [10, 21, 5, 16, 2, 23, 8, 13, 19, 4, 17, 6, 24, 1, 14, 20, 11, 7, 25, 9, 15, 18, 3, 12, 22],
    [25, 7, 19, 3, 14, 9, 21, 1, 16, 12, 4, 18, 11, 23, 6, 13, 2, 20, 8, 15, 22, 10, 5, 24, 17],
    [16, 2, 13, 20, 9, 24, 5, 18, 7, 22, 1, 15, 10, 4, 19, 11, 23, 6, 14, 3, 21, 17, 8, 25, 12],
    [8, 24, 3, 15, 11, 20, 6, 17, 2, 21, 12, 4, 19, 9, 25, 7, 13, 1, 18, 10, 5, 22, 14, 23, 16],
    [22, 10, 17, 5, 20, 3, 14, 9, 24, 1, 16, 21, 7, 13, 18, 25, 8, 4, 11, 6, 19, 12, 2, 15, 23],
    [1, 15, 20, 6, 23, 11, 3, 25, 8, 14, 19, 7, 12, 2, 17, 4, 21, 10, 16, 5, 24, 13, 9, 22, 18],
    [13, 18, 4, 21, 8, 5, 11, 19, 1, 16, 24, 2, 15, 10, 22, 9, 6, 25, 3, 20, 17, 14, 7, 12, 23],
    [9, 22, 16, 1, 19, 12, 25, 4, 18, 7, 3, 14, 21, 6, 11, 23, 10, 5, 15, 2, 8, 20, 17, 13, 24]
];

// Game state
let currentNumber = 1;
let currentGrid = [];
let correctClicks = 0;
let gameMode = 'easy'; // 'easy' or 'hard'
let timerDuration = 30; // in seconds
let timeRemaining = 30;
let timerInterval = null;
let gameActive = false;

// DOM elements
const gridContainer = document.getElementById('gridContainer');
const currentNumberDisplay = document.getElementById('currentNumber');
const progressDisplay = document.getElementById('progress');
const timerDisplay = document.getElementById('timerDisplay');
const refreshBtn = document.getElementById('refreshBtn');
const completionMessage = document.getElementById('completionMessage');
const gameOverMessage = document.getElementById('gameOverMessage');
const modeButtons = document.querySelectorAll('.mode-btn');
const timerButtons = document.querySelectorAll('.timer-btn');
const darkModeToggle = document.getElementById('darkModeToggle');

// Dark mode initialization
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// Toggle dark mode
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Initialize game
function initGame() {
    // Stop existing timer
    stopTimer();
    
    // Reset game state
    currentNumber = 1;
    correctClicks = 0;
    timeRemaining = timerDuration;
    gameActive = true;
    
    // Select random configuration
    const randomIndex = Math.floor(Math.random() * gridConfigurations.length);
    currentGrid = [...gridConfigurations[randomIndex]];
    
    // Render grid
    renderGrid();
    
    // Update display
    updateDisplay();
    
    // Hide messages
    completionMessage.classList.remove('show');
    gameOverMessage.classList.remove('show');
    
    // Start timer
    startTimer();
}

// Render grid
function renderGrid() {
    gridContainer.innerHTML = '';
    
    currentGrid.forEach((number) => {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.textContent = number;
        cell.dataset.number = number;
        
        cell.addEventListener('click', () => handleCellClick(cell, number));
        
        gridContainer.appendChild(cell);
    });
}

// Handle cell click
function handleCellClick(cell, number) {
    if (!gameActive) return;
    
    // Check if already clicked
    if (cell.classList.contains('correct') || cell.classList.contains('clicked-hard')) {
        return;
    }
    
    // Check if correct sequence
    if (number === currentNumber) {
        // Apply mode-specific visual feedback
        if (gameMode === 'easy') {
            // Easy mode: show green circle
            cell.classList.add('correct');
        } else {
            // Hard mode: NO visual change, just disable pointer events
            cell.classList.add('clicked-hard');
        }
        
        // Increment
        currentNumber++;
        correctClicks++;
        
        // Update display
        updateDisplay();
        
        // Check completion
        if (correctClicks === 25) {
            gameActive = false;
            stopTimer();
            setTimeout(() => {
                showCompletionMessage();
            }, 300);
        }
    } else {
        // Add shake animation for incorrect click
        cell.classList.add('incorrect-shake');
        setTimeout(() => {
            cell.classList.remove('incorrect-shake');
        }, 500);
    }
}

// Timer functions
function startTimer() {
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        // Warning when less than 10 seconds
        if (timeRemaining <= 10) {
            timerDisplay.classList.add('warning');
        }
        
        // Game over when time runs out
        if (timeRemaining <= 0) {
            gameActive = false;
            stopTimer();
            showGameOverMessage();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    timerDisplay.classList.remove('warning');
}

function updateTimerDisplay() {
    timerDisplay.textContent = timeRemaining;
}

// Update display
function updateDisplay() {
    currentNumberDisplay.textContent = currentNumber;
    progressDisplay.textContent = `${correctClicks}/25`;
}

// Show completion message
function showCompletionMessage() {
    completionMessage.classList.add('show');
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        completionMessage.classList.remove('show');
    }, 3000);
}

// Show game over message
function showGameOverMessage() {
    gameOverMessage.classList.add('show');
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        gameOverMessage.classList.remove('show');
    }, 3000);
}

// Mode selection handlers
modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        modeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update game mode
        gameMode = btn.dataset.mode;
        
        // Restart game with new mode
        initGame();
    });
});

// Timer selection handlers
timerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        timerButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update timer duration
        timerDuration = parseInt(btn.dataset.time);
        
        // Restart game with new timer
        initGame();
    });
});

// Event listeners
refreshBtn.addEventListener('click', initGame);
darkModeToggle.addEventListener('click', toggleDarkMode);

// Click messages to hide
completionMessage.addEventListener('click', () => {
    completionMessage.classList.remove('show');
});

gameOverMessage.addEventListener('click', () => {
    gameOverMessage.classList.remove('show');
});

// Initialize on page load
initDarkMode();
initGame();
