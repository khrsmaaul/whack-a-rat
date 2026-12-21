// Pengaturan tiap difficulty
const CONFIG = {
  easy: { lives: 3, count: 2, interval: 3000, duration: 3000 },
  hard: { lives: 1, count: 3, interval: 2000, duration: 2000 }
};
const MAD_TIME = 1000;   // tikus berjas yang dipukul tampil marah selama 1 detik

const IMG = {
  green: 'assets/images/green-rat.png',
  suit: 'assets/images/suit-rat.png',
  mad: 'assets/images/suit-rat-mad.png'
};
const SOUND = {
  whack: 'assets/sounds/rat-whacked.mp3',
  mad: 'assets/sounds/rat-mad.mp3'
};

const player = JSON.parse(sessionStorage.getItem('player'));
let cfg;

const rats = document.querySelectorAll('.rat');
const holes = new Array(9).fill(null);

let score = 0;
let lives = 0;
let ended = false;
const GAME_TIME = 60;
let timeLeft = GAME_TIME;
let tickId = null;
let spawnId = null;

if (player === null) {
  window.location.replace('option.html');
} else {
  cfg = CONFIG[player.difficulty];
  lives = cfg.lives;
  setupHud();
  setupClicks();
  startGame();
}

function setupHud() {
  document.getElementById('hud-name').textContent = player.name.toUpperCase();
  updateHud();
}

function updateHud() {
  document.getElementById('hud-score').textContent = score;
  document.getElementById('hud-lives').textContent = lives;

  const timerEl = document.getElementById('hud-timer');
  timerEl.textContent = timeLeft + 's';
  timerEl.classList.toggle('warn', timeLeft <= 10);
}

// Putar suara. new Audio dibuat tiap kali, jadi suara bisa tumpang tindih
function playSound(src) {
  const audio = new Audio(src);
  audio.play().catch(() => {});
}

// Pasang klik di setiap tikus
function setupClicks() {
  rats.forEach((rat, i) => {
    rat.addEventListener('click', () => whack(i));
  });
}

function showRat(i) {
  const type = Math.random() < 0.5 ? 'green' : 'suit';

  rats[i].src = IMG[type];
  rats[i].classList.add('up');

  holes[i] = {
    type: type,
    whacked: false,
    timeoutId: setTimeout(() => hideRat(i), cfg.duration)
  };
}

function hideRat(i) {
  if (holes[i] !== null) {
    clearTimeout(holes[i].timeoutId);
  }
  holes[i] = null;
  rats[i].classList.remove('up');
}

function whack(i) {
  const rat = holes[i];

  // abaikan kalau game selesai, lubang kosong, atau tikus ini sudah dipukul
  if (ended || rat === null || rat.whacked) return;

  playSound(SOUND.whack);
  clearTimeout(rat.timeoutId);   // batalkan jadwal turun yang lama

  if (rat.type === 'green') {
    score++;
    hideRat(i);
  } else {
    rat.whacked = true;
    playSound(SOUND.mad);
    rats[i].src = IMG.mad;
    rat.timeoutId = setTimeout(() => hideRat(i), MAD_TIME);   // jadwal baru: 1 detik
    lives--;
  }

  updateHud();

    if (lives <= 0) {
    stopGame('lose');
  }
}

function spawnRound() {
  const free = [];
  for (let i = 0; i < 9; i++) {
    if (holes[i] === null) free.push(i);
  }

  for (let n = 0; n < cfg.count && free.length > 0; n++) {
    const pick = Math.floor(Math.random() * free.length);
    const index = free.splice(pick, 1)[0];
    showRat(index);
  }
}

function startGame() {
  spawnRound();
  spawnId = setInterval(spawnRound, cfg.interval);
  tickId = setInterval(tick, 1000);
}

function tick() {
  timeLeft--;
  updateHud();
  if (timeLeft <= 0) {
    stopGame('win');
  }
}

function stopGame(status) {
  if (ended) return;
  ended = true;

  clearInterval(spawnId);
  clearInterval(tickId);
  holes.forEach(rat => {
    if (rat !== null) clearTimeout(rat.timeoutId);
  });

  const result = { status: status, name: player.name, score: score };

  // hanya yang menang masuk leaderboard
  if (status === 'win') {
    result.id = addScore(player.name, score);
  }

  sessionStorage.setItem('result', JSON.stringify(result));
  window.location.href = 'result.html';
}

// ---------- Palu sebagai kursor ----------
const hammer = document.getElementById('hammer');

document.addEventListener('pointermove', (e) => {
  hammer.classList.add('visible');
  hammer.style.left = e.clientX + 'px';
  hammer.style.top = e.clientY + 'px';
});

document.addEventListener('pointerdown', () => {
  hammer.classList.add('swing');
});

document.addEventListener('pointerup', () => {
  hammer.classList.remove('swing');
});