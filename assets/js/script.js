const diceContainer = document.getElementById('diceContainer');
const rollBtn = document.getElementById('rollBtn');
const resetBtn = document.getElementById('resetBtn');
const addDiceBtn = document.getElementById('addDiceBtn');
const removeDiceBtn = document.getElementById('removeDiceBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const soundboardBtn = document.getElementById('soundboardBtn');
const totalDisplay = document.getElementById('total');
const rollsDisplay = document.getElementById('rolls');
const diceCountDisplay = document.getElementById('diceCount');

let totalScore = 0;
let rollCount = 0;
let diceCount = 2;
const MAX_DICE = 6;
const MIN_DICE = 1;

// --- SONS ---
const diceSounds = {
    1: new Audio('assets/sounds/sound1.mp3'),
    2: new Audio('assets/sounds/sound2.mp3'),
    3: new Audio('assets/sounds/sound3.mp3')
};
Object.values(diceSounds).forEach(sound => sound.volume = 0.6);

function playDiceSound(count) {
    let sound;
    if (count === 1) sound = diceSounds[1];
    else if (count === 2) sound = diceSounds[2];
    else sound = diceSounds[3];
    sound.currentTime = 0;
    sound.play();
}

// --- POSITIONS DES POINTS ---
const dotPositions = {
    1: [[100, 100]],
    2: [[70, 70], [130, 130]],
    3: [[70, 70], [100, 100], [130, 130]],
    4: [[70, 70], [130, 70], [70, 130], [130, 130]],
    5: [[70, 70], [130, 70], [100, 100], [70, 130], [130, 130]],
    6: [[70, 70], [130, 70], [70, 100], [130, 100], [70, 130], [130, 130]]
};

// --- FONCTIONS ---
function updateDiceCountDisplay() {
    diceCountDisplay.textContent = `${diceCount} dé${diceCount > 1 ? 's' : ''}`;
    addDiceBtn.disabled = diceCount >= MAX_DICE;
    removeDiceBtn.disabled = diceCount <= MIN_DICE;
}

function createDice(index) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'dice');
    svg.setAttribute('data-dice', index);
    svg.setAttribute('viewBox', '0 0 200 200');
    
    svg.innerHTML = `
        <g class="dice-face">
            <rect x="40" y="40" width="120" height="120" rx="15" fill="#ffffff" stroke="#333" stroke-width="3" filter="url(#shadow)"/>
            <g class="dots"></g>
        </g>
    `;
    
    return svg;
}

function addDice() {
    if (diceCount < MAX_DICE) {
        diceCount++;
        const newDice = createDice(diceCount);
        diceContainer.appendChild(newDice);
        drawDots(newDice, 1);
        updateDiceCountDisplay();
    }
}

function removeDice() {
    if (diceCount > MIN_DICE) {
        const lastDice = diceContainer.lastElementChild;
        diceContainer.removeChild(lastDice);
        diceCount--;
        updateDiceCountDisplay();
    }
}

function drawDots(diceElement, value) {
    const dotsGroup = diceElement.querySelector('.dots');
    dotsGroup.innerHTML = '';
    const positions = dotPositions[value];
    positions.forEach(([cx, cy]) => {
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', cx);
        dot.setAttribute('cy', cy);
        dot.setAttribute('r', '10');
        dot.setAttribute('fill', '#333');
        dotsGroup.appendChild(dot);
    });
}

function rollDice() {
    const allDice = diceContainer.querySelectorAll('.dice');
    const values = [];

    // jouer le son adapté
    playDiceSound(diceCount);

    // animation de secousse du container
    const container = document.querySelector('.container');
    container.classList.add('shake');
    setTimeout(() => container.classList.remove('shake'), 400);

    allDice.forEach(dice => {
        dice.classList.add('rolling');
    });
    
    setTimeout(() => {
        let sum = 0;
        allDice.forEach(dice => {
            const value = Math.floor(Math.random() * 6) + 1;
            values.push(value);
            drawDots(dice, value);
            dice.classList.remove('rolling');
            sum += value;
        });
        
        totalScore += sum;
        rollCount++;
        totalDisplay.textContent = totalScore;
        rollsDisplay.textContent = rollCount;
    }, 600);
}

function resetGame() {
    totalScore = 0;
    rollCount = 0;
    totalDisplay.textContent = '0';
    rollsDisplay.textContent = '0';
    const allDice = diceContainer.querySelectorAll('.dice');
    allDice.forEach(dice => drawDots(dice, 1));
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => console.log('Erreur plein écran:', err));
    } else {
        document.exitFullscreen();
    }
}

function openSoundboard() {
    window.open('https://septieme7.github.io/SoundBoard7/', '_blank');
}

// --- ÉVÉNEMENTS ---
rollBtn.addEventListener('click', rollDice);
resetBtn.addEventListener('click', resetGame);
addDiceBtn.addEventListener('click', addDice);
removeDiceBtn.addEventListener('click', removeDice);
fullscreenBtn.addEventListener('click', toggleFullscreen);
soundboardBtn.addEventListener('click', openSoundboard);

// --- INIT ---
const allDice = diceContainer.querySelectorAll('.dice');
allDice.forEach(dice => drawDots(dice, 1));
updateDiceCountDisplay();
