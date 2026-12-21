const BOARD_KEY = 'whackarat_board';

// Baca daftar dari localStorage. Kalau kosong atau rusak, pakai daftar kosong
function getBoard() {
  try {
    const data = JSON.parse(localStorage.getItem(BOARD_KEY));
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

// Tambah skor baru, urutkan dari terbesar, simpan 10 teratas.
// Mengembalikan id entri baru supaya bisa di-highlight.
function addScore(name, score) {
  const board = getBoard();

  const entry = {
    id: Date.now() + '-' + Math.floor(Math.random() * 100000),
    name: name,
    score: score
  };

  board.push(entry);
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem(BOARD_KEY, JSON.stringify(board.slice(0, 10)));

  return entry.id;
}