# Web UI Automation – Katalon CURA

Muhamad Darus Salam · Homework Digital Skola

Target pengujian: https://katalon-demo-cura.herokuapp.com/

## Menjalankan tes

Gunakan Node.js 20 atau lebih baru dan Google Chrome. Buka CMD di folder project, lalu jalankan:

```cmd
npm.cmd ci
npm.cmd test
```

Tes berjalan di Chrome headless. Untuk melihat browser saat berjalan, ketik `set HEADLESS=0` sebelum `npm.cmd test`. Project menggunakan akun demo yang ditampilkan situs. Variabel lingkungan `TEST_USERNAME` dan `TEST_PASSWORD` dapat digunakan untuk akun latihan lain.

## Skenario

1. Login membuka Make Appointment
2. Password salah
3. Username salah
4. Username kosong
5. Password kosong

## Hooks Mocha

| Hook | Pekerjaan |
| --- | --- |
| `before` | Menyiapkan URL dan akun demo sekali untuk suite. |
| `beforeEach` | Membuka formulir login dalam sesi Chrome baru untuk setiap skenario. |
| `afterEach` | Mencatat hasil dan menutup Chrome setelah setiap skenario. |
| `after` | Menampilkan jumlah skenario lulus setelah suite selesai. |
