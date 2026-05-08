const gameBoard = document.getElementById('gameBoard');
const restartBtn = document.getElementById('restartBtn');

// The emojis we will use for the cards
const emojis = ['🚀', '🚀', '👽', '👽', '🍕', '🍕', '🎸', '🎸', '🎮', '🎮', '💡', '💡', '🌟', '🌟', '🔥', '🔥'];

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

// Function to shuffle the array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Function to initialize the game
function createBoard() {
    // Clear existing board
    gameBoard.innerHTML = '';
    
    // Shuffle the emojis
    const shuffledEmojis = shuffle([...emojis]);

    // Create a card for each emoji
    shuffledEmojis.forEach(emoji => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.framework = emoji; // Store the emoji to check for matches

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">❓</div>
                <div class="card-back">${emoji}</div>
            </div>
        `;

        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

// Logic to handle flipping a card
function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return; // Prevent double-clicking the same card

    this.classList.add('flip');

    if (!hasFlippedCard) {
        // First click
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Second click
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;

    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    // If they match, remove the click event so they stay face up
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetBoard();
}

function unflipCards() {
    // If no match, lock the board and flip them back after a short delay
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// Restart button event
restartBtn.addEventListener('click', createBoard);

// Start the game for the first time
createBoard();