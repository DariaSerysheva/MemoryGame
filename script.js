const symbols = [
  '🍎','🍌','🍇','🍒','🍋','🥝','🍓','🍉',
  '🍑','🥥','🍍','🥭','🍈','🍐','🍏','🍊',
  '🥑','🥕','🌽','🍅'
];

const board = document.getElementById('memory-board');
const restartBtn = document.getElementById('restartBtn');
const difficultySelect = document.getElementById('difficulty');

const timeEl = document.getElementById('time');
const movesEl = document.getElementById('moves');

let first = null;
let lock = false;

// --- Liczniki ---
let moves = 0;
let time = 0;
let timerInterval = null;
let matchedPairs = 0;

function startTimer() {
  if (timerInterval) return; // timer już działa
  timerInterval = setInterval(() => {
    time++;
    timeEl.textContent = time;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetStats(totalPairs) {
  moves = 0;
  time = 0;
  matchedPairs = 0;

  movesEl.textContent = moves;
  timeEl.textContent = time;

  stopTimer();
}

// --- Poziomy trudności ---
function getDifficultySize() {
  switch (difficultySelect.value) {
    case "easy": return { cols: 4, rows: 4, pairs: 8 };
    case "medium": return { cols: 5, rows: 4, pairs: 10 };
    case "hard": return { cols: 6, rows: 6, pairs: 18 };
  }
}

// --- Generowanie planszy ---
function generateBoard() {
  board.innerHTML = "";
  first = null;
  lock = false;

  const { cols, rows, pairs } = getDifficultySize();
  resetStats(pairs);  // reset liczników

  board.style.gridTemplateColumns = `repeat(${cols}, 80px)`;

  let selectedSymbols = symbols.slice(0, pairs);
  let cards = [...selectedSymbols, ...selectedSymbols].sort(() => Math.random() - 0.5);

  cards.forEach(sym => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.sym = sym;

    card.onclick = () => {
      startTimer(); // start czasu przy pierwszym ruchu

      if (lock || card.classList.contains('flipped')) return;

      card.classList.add('flipped');
      card.textContent = sym;

      if (!first) {
        first = card;
      } else {
        lock = true;
        moves++;
        movesEl.textContent = moves;

        if (first.dataset.sym === sym) {
          matchedPairs++;

          // Czy gra skończona?
          if (matchedPairs === pairs) {
            stopTimer();
          }

          first = null;
          lock = false;
        } else {
          setTimeout(() => {
            first.classList.remove('flipped');
            first.textContent = "";
            card.classList.remove('flipped');
            card.textContent = "";
            first = null;
            lock = false;
          }, 800);
        }
      }
    };

    board.appendChild(card);
  });
}

restartBtn.addEventListener("click", generateBoard);
difficultySelect.addEventListener("change", generateBoard);

generateBoard();

