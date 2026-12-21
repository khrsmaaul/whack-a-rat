// id entri terbaru, dikirim lewat alamat (?latest=...). Kosong kalau dibuka dari title
const latestId = new URLSearchParams(window.location.search).get('latest');

const list = document.getElementById('board');
const entries = getBoard().slice(0, 10);

for (let i = 0; i < 10; i++) {
  const entry = entries[i];            // undefined kalau slot ini kosong

  const li = document.createElement('li');

  const rank = document.createElement('span');
  rank.textContent = i + 1;

  const name = document.createElement('span');
  name.textContent = entry ? entry.name : '---';

  const score = document.createElement('span');
  score.textContent = entry ? entry.score : '-';

  // sorot skor yang baru saja dimainkan
  if (entry && latestId && entry.id === latestId) {
    li.classList.add('me');
  }

  li.append(rank, name, score);
  list.appendChild(li);
}

document.getElementById('btn-close').addEventListener('click', () => {
  window.location.href = 'index.html';
});