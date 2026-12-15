# Portal Projek TIK + Asisten AI Gemini

Kumpulan projek **TIK (Teknologi Informasi dan Komunikasi)** yang digabungkan dalam satu aplikasi web interaktif dan skrip CLI Python, dilengkapi fitur **Asisten Belajar TIK berbasis Gemini API** (`gemini-4-hydrogen` via Interactions API).

## Daftar Projek di Folder Ini

1. **Materi & Kuis Interaktif TIK** (`index.html`, `app.js`)
   - Ringkasan materi Jaringan Komputer (IP Address & DNS), Keamanan Siber (HTTPS & 2FA), serta Algoritma & Pemrograman.
   - Kuis interaktif dengan penilaian skor otomatis dan tombol tanya langsung ke Gemini AI.
2. **Konverter Sistem Bilangan Komputer** (`index.html`, `app.js`)
   - Konversi langsung antar **Desimal (10)**, **Biner (2)**, **Oktal (8)**, dan **Heksadesimal (16)**.
   - Menampilkan langkah pembagian berulang Desimal ke Biner.
3. **Asisten Belajar TIK dengan Gemini API** (`app.js`, `gemini_tik_assistant.py`)
   - Menggunakan model `gemini-4-hydrogen` melalui Gemini Interactions API (`POST /v1/interactions`) dengan memori percakapan (`previous_interaction_id`).
   - Tersedia prompt cepat untuk membuat soal kuis TIK otomatis atau menjelaskan konsep TIK.

## Cara Menjalankan Aplikasi Web

1. Buka file `index.html` langsung di browser (Chrome, Edge, atau Firefox).
2. Untuk menggunakan tab **3. Asisten AI Gemini**, masukkan **Gemini API Key** dari Google AI Studio pada kolom yang tersedia.

## Cara Menjalankan Versi Python CLI (Opsional)

```powershell
pip install -U google-genai
$env:GEMINI_API_KEY="API_KEY_KAMU"
python gemini_tik_assistant.py
```

## Panduan Membuat Akun GitHub & Mengunggah Projek Ini

1. Buka `https://github.com/signup` di browser.
2. Masukkan email aktif, buat kata sandi, pilih username, lalu selesaikan verifikasi CAPTCHA dan kode verifikasi email.
3. Setelah masuk, klik **New repository** (misalnya beri nama `projek-tik-gemini`).
4. Unggah seluruh file di folder ini (`index.html`, `style.css`, `app.js`, `gemini_tik_assistant.py`, `README.md`) melalui tombol **Add file > Upload files** atau menggunakan `git push`.
