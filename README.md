# 🦠 InfoCOVID — Dashboard COVID-19 Amerika Serikat

Dashboard interaktif berbasis React untuk memantau statistik COVID-19 di Amerika Serikat, menggunakan data dari [The COVID Tracking Project](https://covidtracking.com/).

---

## 📸 Fitur Utama

- 📊 **Statistik Nasional & Per-Negara Bagian** — Lihat angka positif, kematian, pemulihan, dan pasien dirawat.
- 🔍 **Filter & Pencarian** — Pilih negara bagian melalui dropdown dan cari menggunakan search bar.
- 📄 **Tabel Paginasi** — Ringkasan seluruh negara bagian dengan navigasi halaman.
- 📈 **Grafik Tren Harian** — Visualisasi data historis per negara bagian menggunakan Line Chart interaktif.
- 🔐 **Autentikasi (Protected Routes)** — Halaman detail dan about hanya bisa diakses setelah login.
- ⚡ **State Global via Context API** — Pengelolaan data terpusat tanpa library tambahan.

---

## 🛠️ Tech Stack

| Teknologi | Versi | Keterangan |
|---|---|---|
| [React](https://react.dev/) | ^19 | UI Library |
| [Vite](https://vitejs.dev/) | ^7 | Build Tool & Dev Server |
| [React Router DOM](https://reactrouter.com/) | ^7 | Client-side Routing |
| [Tailwind CSS](https://tailwindcss.com/) | ^4 | Utility-first Styling |
| [Flowbite React](https://flowbite-react.com/) | ^0.12 | UI Components |
| [Chart.js](https://www.chartjs.org/) + [react-chartjs-2](https://react-chartjs-2.js.org/) | ^4 / ^5 | Grafik & Visualisasi |
| [React Icons](https://react-icons.github.io/react-icons/) | ^5 | Icon Library |

---

## 📁 Struktur Folder

```
src/
├── App.jsx               # Halaman utama (Dashboard Nasional)
├── Template.jsx          # Layout wrapper (Navbar + Outlet + Footer)
├── main.jsx              # Entry point, setup RouterProvider & CovidProvider
│
├── router/
│   └── index.jsx         # Definisi semua route (public & protected)
│
├── context/
│   └── CovidContext.jsx  # Global state: data COVID, status login, fetch API
│
├── middleware/
│   └── auth.js           # Route loader — redirect ke /login jika belum login
│
├── pages/
│   ├── Login.jsx         # Halaman login (token dummy ke localStorage)
│   ├── StateDetail.jsx   # Halaman detail + grafik per negara bagian
│   └── About.jsx         # Halaman tentang proyek
│
├── components/
│   ├── NavbarComp.jsx    # Navigasi atas (dengan indikator login/logout)
│   ├── FooterComp.jsx    # Footer halaman
│   ├── SpinnerComp.jsx   # Loading spinner
│   ├── ErrorComp.jsx     # Tampilan error + tombol retry
│   ├── StatsGrid.jsx     # Grid kartu statistik (positif, kematian, dll.)
│   ├── StatCard.jsx      # Satu kartu statistik
│   ├── StateDropdown.jsx # Dropdown pilih negara bagian (sync URL param)
│   └── LineChart.jsx     # Grafik tren harian (Chart.js)
│
└── data/
    └── usStates.js       # Daftar kode & nama negara bagian AS
```

---

## 🗺️ Routing

| Path | Akses | Komponen | Keterangan |
|---|---|---|---|
| `/` | Public | `App.jsx` | Dashboard utama |
| `/login` | Public | `Login.jsx` | Halaman login |
| `/state/:code` | **Protected** | `StateDetail.jsx` | Detail & grafik negara bagian |
| `/about` | **Protected** | `About.jsx` | Halaman tentang |

> **Protected routes** menggunakan `loader: auth` dari React Router v7. Jika `access_token` tidak ada di `localStorage`, pengguna akan diredirect ke `/login`.

---

## 🌐 API

Data bersumber dari **The COVID Tracking Project** (arsip Maret 2021):

```
GET https://api.covidtracking.com/v1/us/current.json
GET https://api.covidtracking.com/v1/states/current.json
GET https://api.covidtracking.com/v1/states/{code}/current.json
GET https://api.covidtracking.com/v1/states/{code}/daily.json
```

Semua fetch dilakukan secara paralel menggunakan `Promise.all()` dengan penanganan `loading` dan `error`.

---

## 🔐 Autentikasi

Login menggunakan **token dummy** yang disimpan di `localStorage`:

```js
localStorage.setItem("access_token", "dummy_token_" + email);
```

State login dikelola di `CovidContext` (`isLoggedIn`, `setIsLoggedIn`, `handleLogout`) sehingga komponen mana pun bisa mengaksesnya.

---

## ⚙️ Cara Menjalankan

### Prasyarat
- Node.js >= 18
- npm >= 9

### Langkah

```bash
# 1. Clone repositori
git clone <url-repo>
cd info-covid

# 2. Install dependensi
npm install

# 3. Jalankan dev server
npm run dev
```

Buka browser di `http://localhost:5173`.

### Build Produksi

```bash
npm run build
npm run preview
```

---

## 🧩 Context API — CovidContext

`CovidContext` menyediakan state global berikut:

| State / Fungsi | Tipe | Keterangan |
|---|---|---|
| `nationalData` | Object | Data COVID nasional terkini |
| `statesData` | Array | Data COVID semua negara bagian |
| `loading` | Boolean | Status loading fetch |
| `error` | String \| null | Pesan error jika fetch gagal |
| `isLoggedIn` | Boolean | Status autentikasi user |
| `fetchAllData()` | Function | Refetch data dari API |
| `handleLogout()` | Function | Hapus token & set `isLoggedIn: false` |

---

## 📖 Halaman & Komponen Utama

### `App.jsx` — Dashboard Utama
- Menampilkan stat cards berdasarkan filter negara bagian (via URL search param `?state=XX`).
- Menampilkan tabel ringkasan semua state dengan **search** dan **paginasi** (10 per halaman).
- Link ke halaman `StateDetail` untuk melihat grafik detail.

### `StateDetail.jsx` — Detail Negara Bagian
- Membaca parameter dinamis `:code` dari URL.
- Fetch data current & daily secara paralel, lalu tampilkan `StatsGrid` dan `LineChart`.

### `LineChart.jsx` — Grafik Tren
- Menggunakan **Chart.js** via `react-chartjs-2`.
- Menampilkan tren kasus positif dan kematian harian dari data historis.

---

## 📝 Lisensi

Proyek ini dibuat untuk tujuan pembelajaran. Data COVID bersumber dari [The COVID Tracking Project](https://covidtracking.com/) yang merupakan arsip publik.
