# 🔨 Whack a Rat

Game web sederhana: tikus muncul acak dari lubang, dan pemain harus memukulnya secepat mungkin untuk mendapat poin. Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework).

**Demo:** _(isi dengan link GitHub Pages setelah diaktifkan)_

---

## Cara Bermain

1. Pilih **PLAY** di title screen, isi **nama**, lalu pilih tingkat kesulitan (**easy** atau **hard**).
2. Waktu bermain **60 detik**. Tikus akan muncul dari 9 lubang (grid 3×3).
3. Klik **tikus berbaju hijau** untuk mendapat **+1 poin**.
4. **Jangan** pukul tikus berjas. Tikus itu akan berubah marah selama 1 detik dan **nyawamu berkurang 1**.
5. Game berakhir dengan dua kemungkinan:
   - **Menang:** waktu habis dan nyawa masih ada. Skor masuk ke leaderboard.
   - **Kalah:** nyawa habis sebelum waktu habis.

### Tingkat Kesulitan

| | Easy | Hard |
|---|---|---|
| Nyawa | 3 | 1 |
| Jumlah tikus per ronde | 2 | 3 |
| Tikus muncul setiap | 3 detik | 2 detik |
| Lama tikus bertahan | 3 detik | 2 detik |

---

## Fitur

- 3 halaman utama (title, game, leaderboard) plus halaman pengaturan dan halaman hasil
- Tombol **START** hanya aktif jika nama sudah diisi
- Palu sebagai kursor, dengan animasi ayun saat klik
- Efek suara: tikus dipukul, tikus marah, menang, dan kalah
- **Leaderboard top 10** yang tersimpan di browser, dengan skor terbaru ter-highlight
- Popup instruksi di title screen

---

## Struktur Proyek

```
whack-a-rat/
├── index.html          # Title screen
├── option.html         # Input nama + pilih difficulty
├── game.html           # Layar permainan
├── result.html         # Layar hasil (menang / kalah)
├── leaderboard.html    # Top 10 skor
├── css/
│   └── style.css
├── js/
│   ├── title.js        # Popup instruksi + tombol leaderboard
│   ├── option.js       # Validasi nama, simpan pilihan pemain
│   ├── game.js         # Logika permainan
│   ├── result.js       # Tampilan hasil + suara menang/kalah
│   ├── leaderboard.js  # Menampilkan top 10
│   └── board.js        # Baca/tulis data leaderboard (dipakai game.js dan leaderboard.js)
└── assets/
    ├── images/
    └── sounds/
```

---

## Cara Menjalankan

Tidak perlu instalasi apa pun.

**Cara 1: langsung**
Buka `index.html` di browser.

**Cara 2: Live Server (disarankan)**
1. Pasang ekstensi **Live Server** di VS Code.
2. Klik kanan `index.html`, pilih **Open with Live Server**.

**Cara 3: GitHub Pages**
Di repositori, buka **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu simpan. Game bisa dimainkan lewat link yang diberikan.

---

## Bagaimana Data Disimpan

| Data | Tempat | Keterangan |
|---|---|---|
| Nama dan difficulty | `sessionStorage` | Sementara, hilang saat tab ditutup |
| Hasil permainan terakhir | `sessionStorage` | Dipakai layar menang/kalah |
| Leaderboard (top 10) | `localStorage` | Bertahan walau browser ditutup |

Leaderboard tersimpan **di browser masing-masing pemain**, bukan di server. Skor di satu perangkat tidak terlihat di perangkat lain. Untuk mereset, hapus key `whackarat_board` di **DevTools → Application → Local Storage**.

---

## Catatan Teknis

- Setiap lubang punya state sendiri (jenis tikus, status sudah dipukul, dan timeout miliknya). Karena itu satu tikus tidak bisa dihitung dua kali, dan tikus lama tidak bisa menghapus tikus baru di lubang yang sama.
- Suara menang dan kalah diputar di halaman hasil. Jika browser memblokir autoplay, suara diputar saat klik pertama.
- Tata letak halaman hasil dan leaderboard memakai "panggung" rasio 4:3 yang menyesuaikan ukuran layar.
- Nama file dan path aset memakai huruf kecil semua, supaya aman di server yang membedakan huruf besar-kecil seperti GitHub Pages.

---

## Teknologi

- HTML5
- CSS3 (Flexbox, Grid, CSS variables)
- JavaScript (ES6+)
