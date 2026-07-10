# 🚀 Panduan Deployment FinTracker

Dokumen ini berisi panduan langkah demi langkah untuk menjalankan aplikasi secara lokal maupun men-deploy ke server production (Vercel untuk Frontend, Render untuk Backend).

---

## TAHAP 1: Setup Database (Google Sheets & Apps Script)

Karena aplikasi ini menggunakan Google Sheets sebagai database, Anda harus menyiapkannya terlebih dahulu.

### 1. Buat Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.google.com) dan buat dokumen kosong baru.
2. Beri nama dokumen, misalnya `FinTracker DB`.
3. Buat 6 sheet (tab) di bagian bawah dengan nama yang **SANGAT SPESIFIK** (perhatikan huruf besar/kecil):
   - `Transactions`
   - `Categories`
   - `Budgets`
   - `SavingsGoals`
   - `Debts`
   - `Settings`
4. Dapatkan **Spreadsheet ID** dari URL. Contoh: `https://docs.google.com/spreadsheets/d/1abc123.../edit` (Ambil bagian `1abc123...`).

### 2. Setup Google Apps Script
1. Di Spreadsheet Anda, klik menu **Extensions > Apps Script**.
2. Hapus kode default, lalu **copy-paste seluruh kode** yang ada di file `google-apps-script.gs` dari folder proyek ini ke editor Apps Script.
3. Simpan kode (Ctrl+S / Cmd+S).
4. Jalankan fungsi `setupSpreadsheet()` sekali dari dropdown menu di atas untuk menginisialisasi header dan data *default*. (Opsional, akan otomatis terbuat saat ada request).

### 3. Deploy Apps Script sebagai Web App
1. Di kanan atas Apps Script editor, klik tombol biru **Deploy > New deployment**.
2. Klik ikon gir (⚙️) di sebelah "Select type", pilih **Web app**.
3. Isi deskripsi (opsional).
4. Di bagian **Execute as**, pilih **Me** (akun email Anda).
5. Di bagian **Who has access**, pilih **Anyone**. *(Penting agar backend bisa mengaksesnya)*.
6. Klik **Deploy**.
7. Google akan meminta otorisasi (Review Permissions). Lanjutkan, pilih akun Anda, klik "Advanced", dan "Go to Untitled project (unsafe)", lalu klik **Allow**.
8. Setelah selesai, Anda akan mendapatkan **Web app URL**. Copy URL tersebut. Ini adalah `GAS_URL` yang akan digunakan di Backend.

---

## TAHAP 2: Setup & Jalankan Backend (Local)

1. Buka terminal, masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Buat file `.env` berdasarkan `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Edit file `.env` dan masukkan `GAS_URL` yang Anda dapatkan dari Tahap 1. Anda juga bisa mengubah PIN default (opsional).
   ```env
   PORT=5000
   GAS_URL=https://script.google.com/macros/s/AKfycbw.../exec
   JWT_SECRET=super_secret_key_finance_tracker_2026
   DEFAULT_PIN=123456
   ```
5. Jalankan server backend:
   ```bash
   npm run dev
   ```
   Backend akan berjalan di `http://localhost:5000`.

---

## TAHAP 3: Setup & Jalankan Frontend (Local)

1. Buka terminal baru, masuk ke folder frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Edit file `vite.config.js` jika backend Anda berjalan di port selain 5000 (defaultnya sudah mengarah ke `http://localhost:5000/api`).
4. Jalankan server frontend:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:5173` di browser.
6. Login menggunakan PIN default yang ada di backend (misal: `123456`).

---

## TAHAP 4: Deployment ke Production

### A. Deploy Backend ke Render (Gratis)
1. Buat akun di [Render.com](https://render.com).
2. Buat **New Web Service**.
3. Hubungkan ke repository GitHub Anda (pastikan folder `backend/` ada di dalamnya, atau set `Root Directory` ke `backend`).
4. Set Build Command: `npm install`
5. Set Start Command: `npm start`
6. Di bagian Environment Variables, masukkan:
   - `GAS_URL` = [URL dari Apps Script Anda]
   - `JWT_SECRET` = [String acak yang panjang]
   - `DEFAULT_PIN` = `123456`
7. Klik Deploy. Tunggu hingga selesai, Anda akan mendapatkan URL seperti `https://fintracker-api.onrender.com`.

### B. Deploy Frontend ke Vercel (Gratis)
1. Buat akun di [Vercel.com](https://vercel.com).
2. Tambahkan New Project, hubungkan ke repository GitHub Anda.
3. Atur **Framework Preset** ke `Vite`.
4. Atur **Root Directory** ke `frontend`.
5. Di bagian Environment Variables, tambahkan:
   - `VITE_API_URL` = `https://fintracker-api.onrender.com/api` (Ganti dengan URL backend Render Anda dari langkah sebelumnya).
6. Klik **Deploy**.
7. Setelah selesai, kunjungi URL Vercel yang diberikan. Aplikasi Anda kini online!

🎉 **Selamat! FinTracker berhasil di-deploy.**
