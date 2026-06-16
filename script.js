// ===== GAME STATE =====
const gameState = {
    currentRound: 0,
    teams: {
        titan: { name: 'Titan Bank', logo: '🦁', score: 0, color: '#E74C3C' },
        imperial: { name: 'Imperial Bank', logo: '🦅', score: 0, color: '#3498DB' },
        fortune: { name: 'Fortune Bank', logo: '🐂', score: 0, color: '#1DB954' },
        legacy: { name: 'Legacy Bank', logo: '👑', score: 0, color: '#FFD700' }
    },
    currentTeam: null,
    musicPlaying: true,
    musicVolume: 0.3
};

// ===== ROUND DATA =====
const rounds = [
    {
        title: "ELIMINATE THE MYTH",
        type: "question",
        question: "Two students deposit the same amount of money. Student A deposits for 2 years. Student B deposits for 6 years. Who earns more simple interest?",
        choices: [
            { text: "Student A", correct: false },
            { text: "Student B", correct: true },
            { text: "Equal", correct: false },
            { text: "Impossible", correct: false }
        ],
        reward: 20,
        timer: 30
    },
    {
        title: "THE BANKER'S DILEMMA",
        type: "question",
        question: "A customer says: 'I deposited money for 5 years, so my interest doubles every year.' What do you say?",
        choices: [
            { text: "Agree", correct: false },
            { text: "Disagree", correct: true },
            { text: "Sometimes", correct: false },
            { text: "Impossible", correct: false }
        ],
        reward: 50,
        timer: 30
    },
    {
        title: "WHO BECOMES RICHER?",
        type: "question",
        question: "Customer A: ฿20,000 at 4% for 5 years. Customer B: ฿40,000 at 2% for 5 years. Who has more interest?",
        details: [
            { label: "Customer A", value: "฿20,000 at 4% for 5 years" },
            { label: "Customer B", value: "฿40,000 at 2% for 5 years" }
        ],
        choices: [
            { text: "Customer A", correct: false },
            { text: "Customer B", correct: true },
            { text: "Equal", correct: false },
            { text: "Impossible", correct: false }
        ],
        reward: 30,
        timer: 30
    },
    {
        title: "THE RISK MARKET",
        type: "risk",
        question: "Choose your investment strategy:",
        choices: [
            { text: "Safe Investment", class: "safe-investment", reward: 30, risk: "Guaranteed" },
            { text: "Stock Market", class: "stock-market", reward: "50% chance: +80 or -50", risk: "Medium" },
            { text: "Crypto", class: "crypto", reward: "50% chance: +150 or 0", risk: "High" },
            { text: "Loan Default", class: "loan-default", reward: "Steal 50 BP", risk: "Extreme" }
        ],
        reward: 0,
        timer: 30
    },
    {
        title: "THE IMPOSSIBLE QUESTION",
        type: "question",
        question: "Who earns more simple interest?",
        details: [
            { label: "Person A", value: "฿50,000 at 4% for 6 years" },
            { label: "Person B", value: "฿75,000 at 8% for 3 years" }
        ],
        choices: [
            { text: "Person A (I = 12,000)", correct: false },
            { text: "Person B (I = 18,000)", correct: true },
            { text: "Equal", correct: false },
            { text: "Impossible", correct: false }
        ],
        reward: 60,
        timer: 30
    },
    {
        title: "DETECT THE FRAUD",
        type: "question",
        question: "I = (10,000)(5)(3) = 150,000. What mistake was made?",
        choices: [
            { text: "Wrong formula", correct: false },
            { text: "Forgot decimal conversion", correct: true },
            { text: "Multiplication error", correct: false },
            { text: "Wrong time unit", correct: false }
        ],
        reward: 40,
        timer: 30
    },
    {
        title: "CEO CHALLENGE",
        type: "question",
        question: "You inherit ฿1,000,000. Which investment produces the greatest simple interest over the period shown?",
        details: [
            { label: "Option A", value: "3% for 20 years = ฿600,000" },
            { label: "Option B", value: "8% for 5 years = ฿400,000" },
            { label: "Option C", value: "10% for 3 years = ฿300,000" }
        ],
        choices: [
            { text: "Option A (3% × 20 years)", correct: true },
            { text: "Option B (8% × 5 years)", correct: false },
            { text: "Option C (10% × 3 years)", correct: false },
            { text: "All equal", correct: false }
        ],
        reward: 100,
        timer: 30
    },
    {
        title: "BANK WAR",
        type: "question",
        question: "Which factors affect simple interest calculations?",
        choices: [
            { text: "Principal only", correct: false },
            { text: "Interest rate only", correct: false },
            { text: "Time period only", correct: false },
            { text: "All three factors", correct: true }
        ],
        reward: 50,
        timer: 30
    }
];

// ===== DOM ELEMENTS =====
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');
const volumeSlider = document.getElementById('volume-slider');
const volumeLabel = document.getElementById('volume-label');
const startBtn = document.getElementById('start-btn');
const teamIntroScreen = document.getElementById('team-intro-screen');
const titleScreen = document.getElementById('title-screen');
const continueBtn = document.getElementById('continue-btn');
const gameContainer = document.getElementById('game-container');
const roundScreens = document.getElementById('round-screens');
const scoreboard = document.getElementById('scoreboard');
const finalScreen = document.getElementById('final-screen');
const championScreen = document.getElementById('champion-screen');
const wheelModal = document.getElementById('wheel-modal');
const spinBtn = document.getElementById('spin-btn');
const wheelResult = document.getElementById('wheel-result');
const playAgainBtn = document.getElementById('play-again-btn');

// ===== INITIALIZATION =====
window.addEventListener('load', () => {
    initializeGame();
    createAnimatedBackground();
    createSparkles();
    createFallingCoins();
});

function initializeGame() {
    // Setup music
    bgm.volume = gameState.musicVolume;
    bgm.loop = true;
    bgm.play().catch(e => console.log('Autoplay prevented:', e));
    
    // Setup event listeners
    musicToggle.addEventListener('click', toggleMusic);
    volumeSlider.addEventListener('input', changeVolume);
    startBtn.addEventListener('click', startGame);
    continueBtn.addEventListener('click', showGameRounds);
    playAgainBtn.addEventListener('click', resetGame);
    
    // Create round screens
    createRoundScreens();
    
    // Setup score buttons
    setupScoreButtons();
}

// ===== MUSIC CONTROL =====
function toggleMusic() {
    gameState.musicPlaying = !gameState.musicPlaying;
    if (gameState.musicPlaying) {
        bgm.play();
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        bgm.pause();
        musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
}

function changeVolume() {
    gameState.musicVolume = volumeSlider.value / 100;
    bgm.volume = gameState.musicVolume;
    volumeLabel.textContent = volumeSlider.value + '%';
}

// ===== GAME FLOW =====
function startGame() {
    titleScreen.classList.remove('active');
    teamIntroScreen.classList.add('active');
}

function showGameRounds() {
    teamIntroScreen.classList.remove('active');
    scoreboard.style.display = 'block';
    showRound(0);
}

function showRound(index) {
    // Hide all rounds
    document.querySelectorAll('.round-screen').forEach(r => r.classList.remove('active'));
    
    if (index < rounds.length) {
        gameState.currentRound = index;
        const roundScreen = document.getElementById(`round-${index}`);
        if (roundScreen) {
            roundScreen.classList.add('active');
            startCountdown(rounds[index].timer);
        }
    } else {
        showFinalRound();
    }
}

function showFinalRound() {
    scoreboard.style.display = 'none';
    document.querySelectorAll('.round-screen').forEach(r => r.classList.remove('active'));
    finalScreen.classList.add('active');
}

function nextRound() {
    showRound(gameState.currentRound + 1);
}

// ===== ROUND CREATION =====
function createRoundScreens() {
    rounds.forEach((round, index) => {
        const roundScreen = document.createElement('div');
        roundScreen.id = `round-${index}`;
        roundScreen.className = 'round-screen';
        roundScreen.innerHTML = `
            <div class="round-counter">ROUND ${index + 1} / ${rounds.length}</div>
            <div class="round-header">${round.title}</div>
            <div class="countdown-timer"><span id="timer-${index}">30</span>s</div>
            <div class="round-content">
                <div class="round-question">${round.question}</div>
                ${round.details ? `<div class="question-details">${round.details.map(d => `<div class="detail-box"><span class="detail-label">${d.label}:</span> ${d.value}</div>`).join('')}</div>` : ''}
                ${round.type === 'question' ? `
                    <div class="answer-choices">
                        ${round.choices.map((choice, i) => `
                            <button class="choice-btn" data-index="${i}" data-correct="${choice.correct}">
                                <span class="choice-label">${String.fromCharCode(65 + i)}</span>
                                <span class="choice-text">${choice.text}</span>
                            </button>
                        `).join('')}
                    </div>
                ` : round.type === 'risk' ? `
                    <div class="risk-cards">
                        ${round.choices.map((choice, i) => `
                            <div class="risk-card ${choice.class}" data-index="${i}">
                                <h4>${choice.text}</h4>
                                <p>${choice.reward}</p>
                                <p class="reward-display">Risk: ${choice.risk}</p>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
        
        roundScreens.appendChild(roundScreen);
        
        // Add event listeners
        if (round.type === 'question') {
            roundScreen.querySelectorAll('.choice-btn').forEach(btn => {
                btn.addEventListener('click', (e) => handleQuestionAnswer(e, index));
            });
        } else if (round.type === 'risk') {
            roundScreen.querySelectorAll('.risk-card').forEach(card => {
                card.addEventListener('click', (e) => handleRiskChoice(e, index));
            });
        }
    });
}

// ===== COUNTDOWN TIMER =====
function startCountdown(duration) {
    const roundIndex = gameState.currentRound;
    const timerEl = document.getElementById(`timer-${roundIndex}`);
    let remaining = duration;
    
    const interval = setInterval(() => {
        remaining--;
        if (timerEl) timerEl.textContent = remaining;
        
        if (remaining <= 0) {
            clearInterval(interval);
            nextRound();
        }
    }, 1000);
}

// ===== ANSWER HANDLING =====
function handleQuestionAnswer(e, roundIndex) {
    const button = e.target.closest('.choice-btn');
    if (!button) return;
    
    const isCorrect = button.dataset.correct === 'true';
    const round = rounds[roundIndex];
    
    // Disable all buttons
    document.querySelectorAll(`#round-${roundIndex} .choice-btn`).forEach(b => {
        b.disabled = true;
    });
    
    // Show result
    if (isCorrect) {
        button.classList.add('correct');
        playSound('correct');
        updateScore(gameState.currentTeam, round.reward);
    } else {
        button.classList.add('incorrect');
        document.querySelectorAll(`#round-${roundIndex} .choice-btn`).forEach(b => {
            if (b.dataset.correct === 'true') b.classList.add('correct');
        });
        playSound('incorrect');
    }
    
    // Move to next round after delay
    setTimeout(() => {
        nextRound();
    }, 2000);
}

function handleRiskChoice(e, roundIndex) {
    const card = e.target.closest('.risk-card');
    if (!card) return;
    
    const index = parseInt(card.dataset.index);
    const choice = rounds[roundIndex].choices[index];
    
    playSound('correct');
    
    // Disable all cards
    document.querySelectorAll(`#round-${roundIndex} .risk-card`).forEach(c => {
        c.style.pointerEvents = 'none';
    });
    
    // Highlight choice
    card.style.borderColor = 'var(--gold)';
    card.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.8)';
    
    // Determine reward
    let reward = 0;
    if (index === 0) reward = 30; // Safe
    else if (index === 1) reward = Math.random() > 0.5 ? 80 : -50; // Stock market
    else if (index === 2) reward = Math.random() > 0.5 ? 150 : 0; // Crypto
    else if (index === 3) reward = 50; // Steal
    
    updateScore(gameState.currentTeam, reward);
    
    setTimeout(() => {
        nextRound();
    }, 2000);
}

// ===== SCORE MANAGEMENT =====
function updateScore(teamKey, points) {
    if (!teamKey || teamKey === 'null') return;
    gameState.teams[teamKey].score += points;
    updateScoreboard();
}

function setupScoreButtons() {
    document.querySelectorAll('.score-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = btn.dataset.action;
            const points = parseInt(btn.dataset.points) || 0;
            
            // For now, just show functionality
            // In a full implementation, you'd track current team
            if (action === 'add' && gameState.currentTeam) {
                updateScore(gameState.currentTeam, points);
            } else if (action === 'subtract' && gameState.currentTeam) {
                updateScore(gameState.currentTeam, -points);
            } else if (action === 'double' && gameState.currentTeam) {
                gameState.teams[gameState.currentTeam].score *= 2;
                updateScoreboard();
            } else if (action === 'reset') {
                Object.keys(gameState.teams).forEach(team => {
                    gameState.teams[team].score = 0;
                });
                updateScoreboard();
            }
        });
    });
}

function updateScoreboard() {
    Object.keys(gameState.teams).forEach(teamKey => {
        const scoreEl = document.querySelector(`.score-value[data-team="${teamKey}"]`);
        if (scoreEl) {
            scoreEl.textContent = gameState.teams[teamKey].score;
            scoreEl.parentElement.style.animation = 'none';
            setTimeout(() => {
                scoreEl.parentElement.style.animation = 'fadeInUp 0.3s ease';
            }, 10);
        }
    });
    
    // Highlight highest score
    let maxScore = Math.max(...Object.values(gameState.teams).map(t => t.score));
    Object.keys(gameState.teams).forEach(teamKey => {
        const scoreEl = document.querySelector(`.score-value[data-team="${teamKey}"]`);
        if (scoreEl && gameState.teams[teamKey].score === maxScore && maxScore > 0) {
            scoreEl.parentElement.style.boxShadow = `0 0 20px rgba(255, 215, 0, 0.8)`;
        } else if (scoreEl) {
            scoreEl.parentElement.style.boxShadow = 'none';
        }
    });
}

// ===== FINAL ROUND =====
document.addEventListener('DOMContentLoaded', () => {
    const submitFinalBtn = document.getElementById('submit-final');
    if (submitFinalBtn) {
        submitFinalBtn.addEventListener('click', calculateFinalResults);
    }
});

function calculateFinalResults() {
    const selectedCard = document.querySelector('.final-card[data-selected="true"]');
    const explanation = document.querySelector('.final-explanation textarea').value;
    
    if (!selectedCard || !explanation) {
        alert('Please select an investment option and provide an explanation.');
        return;
    }
    
    const riskType = selectedCard.className.split(' ')[1];
    const principal = 500000;
    
    let rate = 0;
    let years = 12;
    
    if (riskType === 'high-risk') {
        rate = 0.10;
    } else if (riskType === 'medium-risk') {
        rate = 0.05;
    } else if (riskType === 'low-risk') {
        rate = 0.02;
    }
    
    const interest = principal * rate * years;
    const total = principal + interest;
    
    Object.keys(gameState.teams).forEach(team => {
        gameState.teams[team].score += 200;
    });
    
    showChampionScreen();
}

// ===== CHAMPION SCREEN =====
function showChampionScreen() {
    finalScreen.classList.remove('active');
    championScreen.classList.add('active');
    
    // Find winner
    let maxScore = -1;
    let winner = null;
    Object.keys(gameState.teams).forEach(teamKey => {
        if (gameState.teams[teamKey].score > maxScore) {
            maxScore = gameState.teams[teamKey].score;
            winner = teamKey;
        }
    });
    
    if (winner) {
        const winnerData = gameState.teams[winner];
        const champCard = document.getElementById('champion-card');
        champCard.innerHTML = `
            <div class="logo">${winnerData.logo}</div>
            <h3>${winnerData.name}</h3>
            <div class="final-score">${winnerData.score} BP</div>
        `;
        champCard.style.borderColor = winnerData.color;
        
        createFireworks();
    }
    
    // Show all scores
    const champScores = document.getElementById('champion-scores');
    champScores.innerHTML = '';
    
    const sorted = Object.entries(gameState.teams)
        .sort(([,a], [,b]) => b.score - a.score);
    
    sorted.forEach(([teamKey, teamData], index) => {
        const rankBox = document.createElement('div');
        rankBox.className = 'rank-box';
        rankBox.style.borderColor = teamData.color;
        rankBox.innerHTML = `
            <div class="rank">🥇</div>
            <div class="team-name">${teamData.name}</div>
            <div class="score">${teamData.score} BP</div>
        `;
        champScores.appendChild(rankBox);
    });
}

function createFireworks() {
    const container = document.querySelector('.fireworks');
    for (let i = 0; i < 30; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        const colors = ['#FFD700', '#1DB954', '#00D9FF', '#E74C3C'];
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 150;
        firework.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        firework.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        container.appendChild(firework);
        
        setTimeout(() => firework.remove(), 1000);
    }
}

// ===== BACKGROUND ANIMATIONS =====
function createAnimatedBackground() {
    const canvas = document.getElementById('background-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let time = 0;
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        time += 0.01;
        
        // Draw stock chart lines
        ctx.strokeStyle = 'rgba(29, 185, 84, 0.1)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < canvas.width; i += 50) {
            const y = canvas.height / 2 + Math.sin(time + i * 0.01) * 20;
            if (i === 0) ctx.moveTo(i, y);
            else ctx.lineTo(i, y);
        }
        ctx.stroke();
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function createSparkles() {
    const container = document.querySelector('.sparkles-container');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 1.5 + 's';
        container.appendChild(sparkle);
    }
}

function createFallingCoins() {
    const container = document.querySelector('.animated-coins');
    if (!container) return;
    
    setInterval(() => {
        const coin = document.createElement('div');
        coin.className = 'coin';
        coin.textContent = ['💰', '💵', '💴', '💶'][Math.floor(Math.random() * 4)];
        coin.style.left = Math.random() * 100 + '%';
        coin.style.animationDuration = (2 + Math.random() * 2) + 's';
        container.appendChild(coin);
        
        setTimeout(() => coin.remove(), 4000);
    }, 500);
}

// ===== SOUND EFFECTS =====
function playSound(type) {
    // Using Web Audio API for simple sounds
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    
    if (type === 'correct') {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.setValueAtTime(600, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.setValueAtTime(0, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'incorrect') {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.setValueAtTime(100, now + 0.2);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.setValueAtTime(0, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
    }
}

// ===== RESET GAME =====
function resetGame() {
    gameState.currentRound = 0;
    Object.keys(gameState.teams).forEach(team => {
        gameState.teams[team].score = 0;
    });
    
    championScreen.classList.remove('active');
    titleScreen.classList.add('active');
    scoreboard.style.display = 'none';
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    const canvas = document.getElementById('background-canvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
