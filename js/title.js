const modal = document.getElementById('modal');
const btnInfo = document.getElementById('btn-info');
const btnClose = document.getElementById('modal-close');

btnInfo.addEventListener('click', () => {
  modal.classList.add('show');
});

btnClose.addEventListener('click', () => {
  modal.classList.remove('show');
});

// klik area gelap di luar kotak putih juga menutup popup
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
  }
});

document.getElementById('btn-leaderboard').addEventListener('click', () => {
  window.location.href = 'leaderboard.html';
});