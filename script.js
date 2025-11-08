// One Piece Characters Database
import { onePieceCharacters } from './characters.js';

// Game State
let gameState = {
    numPlayers: 2,
    playerNames: ['Player 1', 'Player 2'],
    currentPlayer: 0, // 0-indexed
    currentCharacter: null,
    players: [
        { name: 'Player 1', team: {}, rerollsLeft: 1 },
        { name: 'Player 2', team: {}, rerollsLeft: 1 }
    ]
};

// Utility Functions
function getRandomCharacters(count) {
    const shuffled = [...onePieceCharacters].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Expose functions for inline HTML handlers (module scope is not global)
window.startGame = startGame;
window.startGameWithSetup = startGameWithSetup;
window.updatePlayerInputs = updatePlayerInputs;
window.rerollCharacter = rerollCharacter;
window.allowDrop = allowDrop;
window.drop = drop;
window.resetGame = resetGame;

function getRandomCharacterExcluding(existingNames) {
    const pool = onePieceCharacters.filter(c => !existingNames.has(c.name));
    if (pool.length === 0) return onePieceCharacters[Math.floor(Math.random() * onePieceCharacters.length)];
    return pool[Math.floor(Math.random() * pool.length)];
}

function getCurrentPlayerData() {
    return gameState.players[gameState.currentPlayer];
}

// Player Setup Functions
function updatePlayerInputs() {
    const numPlayers = parseInt(document.getElementById('player-count').value);
    const container = document.getElementById('player-names-container');
    container.innerHTML = '';
    
    for (let i = 0; i < numPlayers; i++) {
        const div = document.createElement('div');
        div.className = 'player-name-input';
        div.innerHTML = `
            <label for="player${i+1}-name">Player ${i+1} Name:</label>
            <input type="text" id="player${i+1}-name" placeholder="Enter name" maxlength="20" value="Player ${i+1}">
        `;
        container.appendChild(div);
    }
}

function startGameWithSetup() {
    const numPlayers = parseInt(document.getElementById('player-count').value);
    const playerNames = [];
    
    for (let i = 0; i < numPlayers; i++) {
        const nameInput = document.getElementById(`player${i+1}-name`);
        const name = nameInput.value.trim() || `Player ${i+1}`;
        playerNames.push(name);
    }
    
    // Initialize game state with player names
    gameState = {
        numPlayers: numPlayers,
        playerNames: playerNames,
        currentPlayer: 0,
        currentCharacter: null,
        players: playerNames.map(name => ({
            name: name,
            team: {},
            rerollsLeft: 1
        }))
    };
    
    showScreen('selection-screen');
    drawNextCharacterForCurrentPlayer();
    updateSelectionScreen();
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Game Flow Functions (legacy - redirects to setup)
function startGame() {
    showScreen('setup-screen');
}

// Build a reliable image URL (no external anime hosts). Use avatar generator.
function fallbackAvatarUrl(name) {
    const base = 'https://ui-avatars.com/api/';
    const params = `?name=${encodeURIComponent(name)}&background=random&size=128&bold=true`;
    return base + params;
}

function resolveImage(character) {
    // Prefer provided image (local or remote); browser will fallback via onerror attribute
    return character.image || fallbackAvatarUrl(character.name);
}

function drawNextCharacterForCurrentPlayer() {
    const playerData = getCurrentPlayerData();
    const existingNames = new Set(Object.values(playerData.team).filter(Boolean).map(c => c.name));
    const char = getRandomCharacterExcluding(existingNames);
    gameState.currentCharacter = { ...char };
}

function updateSelectionScreen() {
    const playerData = getCurrentPlayerData();
    
    // Update player indicator
    document.getElementById('current-player-name').textContent = playerData.name;
    document.getElementById('rerolls-left').textContent = playerData.rerollsLeft;
    
    // Update reroll button
    const rerollBtn = document.getElementById('reroll-btn');
    rerollBtn.disabled = playerData.rerollsLeft === 0 || !gameState.currentCharacter;
    
    // Render character cards
    renderCharacterCards();
    
    // Render team slots
    renderTeamSlots();
}

function renderCharacterCards() {
    const container = document.getElementById('character-cards');
    container.innerHTML = '';
    const character = gameState.currentCharacter;
    if (!character) return;
    const card = document.createElement('div');
    card.className = 'character-card';
    card.draggable = true;
    card.dataset.index = 'current';
    const imgHTML = `<img src="${resolveImage(character)}" alt="${character.name}" class="character-image" onerror="this.onerror=null;this.src='${fallbackAvatarUrl('')}${'&name='.concat(encodeURIComponent(character.name))}'">`;
    card.innerHTML = `
        <div class="character-image-container">${imgHTML}</div>
        <div class="character-name">${character.name}</div>
        <div class="character-power">⚡ ${character.power}</div>
        <div style="margin-top:8px;color:#777;font-size:.9em;">Tap to select, then tap a role</div>
    `;
    card.addEventListener('dragstart', dragStart);
    card.addEventListener('dragend', dragEnd);
    
    // Add touch support for mobile
    card.addEventListener('touchstart', handleTouchStart);
    card.addEventListener('click', handleCardClick);
    
    container.appendChild(card);
}

// Selection no longer needed; characters are placed immediately per turn

function rerollCharacter() {
    const playerData = getCurrentPlayerData();
    if (playerData.rerollsLeft === 0 || !gameState.currentCharacter) return;
    const existingNames = new Set(Object.values(playerData.team).filter(Boolean).map(c => c.name));
    const newChar = getRandomCharacterExcluding(existingNames);
    gameState.currentCharacter = { ...newChar };
    playerData.rerollsLeft--;
    updateSelectionScreen();
}

// Drag and Drop Functions
let draggedCharacterIndex = null;
let selectedCard = null;

function dragStart(e) {
    draggedCharacterIndex = e.target.dataset.index;
    requestAnimationFrame(() => {
        e.target.classList.add('dragging');
    });
    // Set drag image to reduce lag
    if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.innerHTML);
    }
}

// Touch and Click Support for Mobile
function handleTouchStart(e) {
    e.preventDefault();
    handleCardClick(e);
}

function handleCardClick(e) {
    const card = e.currentTarget;
    
    // Remove previous selection
    if (selectedCard) {
        selectedCard.classList.remove('selected');
    }
    
    // Select this card
    selectedCard = card;
    card.classList.add('selected');
    
    // Show visual feedback
    const slots = document.querySelectorAll('.slot');
    slots.forEach(slot => {
        if (!getCurrentPlayerData().team[slot.dataset.role]) {
            slot.classList.add('slot-available');
        }
    });
}

function dragEnd(e) {
    requestAnimationFrame(() => {
        e.target.classList.remove('dragging');
    });
}

function allowDrop(e) {
    e.preventDefault();
    if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move';
    }
    requestAnimationFrame(() => {
        e.currentTarget.classList.add('drag-over');
    });
}

function drop(e) {
    e.preventDefault();
    requestAnimationFrame(() => {
        e.currentTarget.classList.remove('drag-over');
    });
    
    const slot = e.currentTarget;
    const role = slot.dataset.role;
    const playerData = getCurrentPlayerData();
    
    // Only allow placing into empty slot
    if (playerData.team[role]) return;
    // Place the current character
    if (draggedCharacterIndex !== null && gameState.currentCharacter) {
        const character = gameState.currentCharacter;
        playerData.team[role] = character;
        draggedCharacterIndex = null;
        gameState.currentCharacter = null;
        advanceTurn();
    }
}

// Remove drag-over class when leaving
function dragLeave(e) {
    requestAnimationFrame(() => {
        e.currentTarget.classList.remove('drag-over');
    });
}

window.dragLeave = dragLeave;

function renderTeamSlots() {
    const playerData = getCurrentPlayerData();
    const slots = document.querySelectorAll('.slot');
    
    slots.forEach(slot => {
        const role = slot.dataset.role;
        const slotContent = slot.querySelector('.slot-content');
        const character = playerData.team[role];
        
        // Remove old event listeners by cloning
        const newSlot = slot.cloneNode(true);
        slot.parentNode.replaceChild(newSlot, slot);
        
        if (character) {
            newSlot.classList.add('filled');
            newSlot.classList.remove('slot-available');
            slotContent.innerHTML = `
                <div class="character-card" style="margin: 0; cursor: default;">
                    <img src="${resolveImage(character)}" alt="${character.name}" class="character-image" onerror="this.onerror=null;this.src='${fallbackAvatarUrl('').concat('&name=')}'+encodeURIComponent('${character.name}')">
                    <div class="character-name">${character.name}</div>
                    <div class="character-power">⚡ ${character.power}</div>
                </div>
            `;
        } else {
            newSlot.classList.remove('filled');
            newSlot.classList.remove('slot-available');
            const newSlotContent = newSlot.querySelector('.slot-content');
            newSlotContent.innerHTML = '<p style="color: #999;">Tap here to place</p>';
            
            // Add click handler for mobile
            newSlot.addEventListener('click', handleSlotClick);
            newSlot.addEventListener('touchend', handleSlotTouch);
        }
    });
}

// Handle slot click/touch for mobile
function handleSlotClick(e) {
    if (!selectedCard || !gameState.currentCharacter) return;
    
    const slot = e.currentTarget;
    const role = slot.dataset.role;
    const playerData = getCurrentPlayerData();
    
    // Only allow placing into empty slot
    if (playerData.team[role]) return;
    
    // Place the character
    playerData.team[role] = gameState.currentCharacter;
    gameState.currentCharacter = null;
    selectedCard.classList.remove('selected');
    selectedCard = null;
    
    // Remove available highlighting
    document.querySelectorAll('.slot-available').forEach(s => {
        s.classList.remove('slot-available');
    });
    
    advanceTurn();
}

function handleSlotTouch(e) {
    e.preventDefault();
    handleSlotClick(e);
}

// Removing after placement is disabled in this mode

// Confirm button not used in alternating mode

function advanceTurn() {
    // Check if all teams are complete
    const requiredRoles = ['captain', 'vice-captain', 'tank', 'assassin', 'support1', 'support2'];
    const allDone = gameState.players.every(player => 
        requiredRoles.every(r => player.team[r])
    );
    
    if (allDone) {
        showResults();
        return;
    }
    
    // Move to next player
    gameState.currentPlayer = (gameState.currentPlayer + 1) % gameState.numPlayers;
    drawNextCharacterForCurrentPlayer();
    updateSelectionScreen();
}

// Victory Sound and Confetti
function playVictorySound() {
    // Create victory sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 587.33, 659.25, 783.99, 880.00]; // C, D, E, G, A
    
    notes.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        
        const startTime = audioContext.currentTime + (index * 0.15);
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + 0.5);
    });
}

function createConfetti() {
    const colors = ['#FFD700', '#FF6347', '#FFA500', '#FF4500', '#FFB84D'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

// Results and Winner Determination
function showResults() {
    showScreen('results-screen');
    
    // Play victory sound and show confetti
    playVictorySound();
    createConfetti();
    
    // Calculate powers for all players
    const playerPowers = gameState.players.map(player => ({
        name: player.name,
        power: calculateTeamPower(player.team),
        team: player.team
    }));
    
    // Sort by power to find winner
    const sorted = [...playerPowers].sort((a, b) => b.power - a.power);
    const maxPower = sorted[0].power;
    const winners = sorted.filter(p => p.power === maxPower);
    
    // Display winner announcement
    const winnerAnnouncement = document.getElementById('winner-announcement');
    if (winners.length === 1) {
        winnerAnnouncement.textContent = `🏆 ${winners[0].name} Wins! 🏆`;
    } else {
        winnerAnnouncement.textContent = `🤝 It's a Tie! 🤝`;
    }
    
    // Display all teams
    const teamsContainer = document.getElementById('teams-comparison');
    teamsContainer.innerHTML = '';
    
    playerPowers.forEach((player, index) => {
        const playerDiv = document.createElement('div');
        playerDiv.className = 'player-team';
        if (player.power === maxPower) {
            playerDiv.classList.add('winner');
        }
        
        playerDiv.innerHTML = `
            <h3>${player.name}'s Crew</h3>
            <div id="player${index}-final-team" class="final-team"></div>
            <div class="team-stats">
                <p>Total Power: <span>${player.power}</span></p>
            </div>
        `;
        
        teamsContainer.appendChild(playerDiv);
        
        // Add VS divider except after last player
        if (index < playerPowers.length - 1) {
            const divider = document.createElement('div');
            divider.className = 'vs-divider';
            divider.textContent = 'VS';
            teamsContainer.appendChild(divider);
        }
    });
    
    // Display each team's characters
    playerPowers.forEach((player, index) => {
        displayFinalTeam(`player${index}-final-team`, player.team);
    });
}

function calculateTeamPower(team) {
    const roleMultipliers = {
        'captain': 1.5,
        'vice-captain': 1.3,
        'tank': 1.2,
        'assassin': 1.2,
        'support1': 1.0,
        'support2': 1.0
    };
    
    let totalPower = 0;
    for (const [role, character] of Object.entries(team)) {
        if (character) {
            totalPower += character.power * roleMultipliers[role];
        }
    }
    
    return Math.round(totalPower);
}

function displayFinalTeam(containerId, team) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const roleLabels = {
        'captain': '👑 Captain',
        'vice-captain': '⭐ Vice Captain',
        'tank': '🛡️ Tank',
        'assassin': '🗡️ Assassin',
        'support1': '💚 Support 1',
        'support2': '💚 Support 2'
    };
    
    for (const [role, character] of Object.entries(team)) {
        if (character) {
            const charDiv = document.createElement('div');
            charDiv.className = 'final-character';
            charDiv.innerHTML = `
                <div class="final-character-info" style="display:flex;align-items:center;gap:10px;">
                    <img src="${resolveImage(character)}" alt="${character.name}" onerror="this.onerror=null;this.src='${fallbackAvatarUrl('').concat('&name=')}'+encodeURIComponent('${character.name}')">
                    <div>
                        <div class="final-character-role">${roleLabels[role]}</div>
                        <div class="final-character-name">${character.name}</div>
                    </div>
                </div>
                <div class="final-character-power">⚡ ${character.power}</div>
            `;
            container.appendChild(charDiv);
        }
    }
}

function resetGame() {
    // Remove winner class
    document.querySelectorAll('.winner').forEach(el => el.classList.remove('winner'));
    
    // Go back to setup screen
    showScreen('setup-screen');
}

