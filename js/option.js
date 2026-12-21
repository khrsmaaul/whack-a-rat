const nameInput = document.getElementById('player-name');
const startBtn = document.getElementById('btn-start');

// Aktifkan tombol hanya kalau nama tidak kosong
function checkName() {
  const name = nameInput.value.trim();
  startBtn.disabled = (name === '');
}

// Simpan data pemain lalu pindah ke halaman game
function startGame() {
  const name = nameInput.value.trim();
  if (name === '') return;

  const difficulty = document.querySelector('input[name="difficulty"]:checked').value;

  const player = { name: name, difficulty: difficulty };
  sessionStorage.setItem('player', JSON.stringify(player));

  window.location.href = 'game.html';
}

nameInput.addEventListener('input', checkName);
startBtn.addEventListener('click', startGame);

checkName();   // cek sekali saat halaman dibuka