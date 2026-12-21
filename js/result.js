const result = JSON.parse(sessionStorage.getItem('result'));

if (result === null) {
  // dibuka tanpa habis main -> kembali ke title
  window.location.replace('index.html');
} else {
  showResult();
}

function showResult() {
  let soundSrc;

  if (result.status === 'win') {
    document.getElementById('win').classList.remove('hidden');
    document.getElementById('win-name').textContent = result.name;
    document.getElementById('win-score').textContent = result.score;
    document.getElementById('btn-leaderboard').href =
      'leaderboard.html?latest=' + encodeURIComponent(result.id);
    soundSrc = 'assets/sounds/game-win.mp3';
  } else {
    document.getElementById('lose').classList.remove('hidden');
    document.getElementById('lose-name').textContent = result.name;
    soundSrc = 'assets/sounds/game-lost.mp3';
  }

  playResultSound(soundSrc);
}

function playResultSound(src) {
  const audio = new Audio(src);

  // Browser kadang memblokir suara otomatis.
  // Kalau gagal, suara diputar saat klik pertama.
  audio.play().catch(() => {
    document.addEventListener('pointerdown', () => audio.play(), { once: true });
  });
}