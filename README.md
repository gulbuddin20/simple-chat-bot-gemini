# Cara Menjalankan Aplikasi

## 1. Install Dependencies

Pastikan sudah install Node.js, lalu jalankan:

```bash
npm install
```

### 2. Setup API Key

Buat file `.env` di folder utama project:

```bash
cp .env.example .env
```

Lalu buka file `.env` dan masukkan API key Gemini Anda:

```env
VITE_GEMINI_API_KEY=masukkan_api_key_disini
```

**Cara mendapatkan API Key:**

1. Buka [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Login dengan akun Google
3. Klik "Create API Key"
4. Copy API key dan paste ke file `.env`

### 3. Jalankan Aplikasi

```bash
npm run dev
```

Buka browser dan akses [http://localhost:5173](http://localhost:5173)
