---
name: image-asset-copy-sync
description: >-
  Workflow teknis untuk menginspeksi koordinat piksel, mengganti atau memperbarui
  teks singkat/nomor WhatsApp/CTA pada aset gambar promosi (.jpg/.png) secara bersih
  dengan System.Drawing PowerShell, memverifikasi hasil visualnya, dan menyinkronkannya
  dengan dokumen markdown di workspace. Gunakan skill ini saat pengguna meminta edit
  teks, nomor kontak, atau CTA langsung di dalam file gambar slide/poster.
---

# Image Asset Copy & Contact Sync Skill

Skill ini memastikan perubahan teks atau nomor kontak pada gambar aset (seperti slide carousel di `assets/`) berjalan presisi tanpa memotong ikon, meninggalkan kotak tambalan, atau tidak sinkron dengan caption tertulis.

## Prosedur Eksekusi Aman (5 Langkah)

### 1. Inventarisasi & Inspeksi Awal
- Periksa seluruh gambar di `assets/` menggunakan `read_file` untuk memastikan file mana saja yang benar-benar memuat teks/nomor target.
- Jangan menebak koordinat dari skrip lama; selalu ukur piksel gambar yang sedang aktif.

### 2. Pemetaan Koordinat & Batas Aman Piksel
Jalankan skrip inspeksi PowerShell (`System.Drawing.Bitmap`) di `scratch/` untuk membaca:
- **Dimensi gambar** (`Width x Height`).
- **Batas ikon/elemen terdekat** (mis. batas kanan ikon WhatsApp hijau) agar area hapus tidak menyentuh ikon.
- **Bounding box teks lama** (koordinat `X_min..X_max`, `Y_min..Y_max`) dan teks pembanding di sebelah/atasnya (untuk menyamakan *cap height*, perataan kiri/kanan, dan kecerahan warna).
- **Area latar bersih terdekat** pada pita vertikal yang sama untuk *background cloning*.

### 3. Penghapusan & Penulisan Ulang Presisi
- **Hapus latar alami:** Gunakan `DrawImage` untuk menyalin patch latar bersih dari area sekitar (menjaga gradasi halus dan menghindari kotak warna solid yang belang), bukan asal menimpa dengan satu warna flat jika latar bergradasi.
- **Tipografi serasi:** Gunakan `SmoothingMode.AntiAlias`, `TextRenderingHint.AntiAliasGridFit`, dan `[System.Drawing.StringFormat]::GenericTypographic` agar perataan `X` presisi tanpa margin tersembunyi GDI+.
- **Simpan kualitas tinggi:** Untuk `.jpg`, gunakan encoder JPEG dengan `Quality = 98`.
- Simpan skrip pembaruan di `scratch/` dan hindari path hardcoded ke folder sementara eksternal yang tidak ada.

### 4. Verifikasi Visual & Piksel Wajib
Setelah skrip berjalan sukses:
1. **Buka gambar hasil edit** dengan `read_file` untuk inspeksi visual langsung (pastikan ikon utuh, tidak ada sisa teks lama, font seimbang, dan posisi rapi).
2. **Jalankan pengecekan koordinat ulang** bila perlu untuk memastikan garis dasar (*baseline*) sejajar dengan elemen pasangan.
3. Hapus file skrip inspeksi sementara jika tidak diperlukan lagi.

### 5. Sinkronisasi Teks & Dokumen
- Cek berkas Markdown terkait (mis. `caption-promosi-days.md` atau `references/preset-days.md`) agar nomor WhatsApp, CTA, dan deskripsi visual pada dokumen konsisten dengan gambar yang baru diperbarui.
