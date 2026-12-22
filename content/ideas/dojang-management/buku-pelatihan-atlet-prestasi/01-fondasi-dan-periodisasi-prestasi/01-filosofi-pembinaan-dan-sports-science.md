---
title: "Bab 1.1: Filosofi Pembinaan Prestasi & Sports Science"
slug: "01-filosofi-pembinaan-dan-sports-science"
date: "2026-12-22"
author: "System Architect Agent"
tags: ["book", "taekwondo", "prestasi", "sports-science", "readiness", "days"]
category: "Technical Books"
status: "draft"
---

# Bab 1.1: Filosofi Pembinaan Prestasi & Sports Science

Pembinaan atlet prestasi memiliki tujuan yang berbeda secara fundamental dari kelas reguler/rekreasional. Kelas reguler berfokus pada penguasaan materi kenaikan tingkat sabuk (*Geup*), kedisiplinan dasar, dan kebugaran umum. Sebaliknya, **pembinaan prestasi** bertujuan menghasilkan performa puncak (*peak performance*) pada jadwal kejuaraan tertentu sambil menjaga atlet tetap bebas cedera.

---

## 1. Pergeseran Paradigma: Dari "Latihan Keras" ke "Latihan Terukur"

Banyak program prestasi di tingkat klub gugur bukan karena kurang latihan, melainkan karena kesalahan manajemen beban (*load mismanagement*): atlet dipaksa berlatih dengan intensitas maksimal setiap hari tanpa memantau kelelahan akumulatif, sehingga mengalami cedera atau kejenuhan menjelang hari pertandingan.

![Ilustrasi Penerapan Sports Science & Athlete Readiness DAYS](../assets/sports-science-readiness-illust.jpg)  
*Gambar 1.1: Integrasi Sports Science DAYS — Pemantauan Readiness 5P dan Beban Latihan secara Real-Time antara Atlet dan Pelatih.*

### Tiga Pilar Pengukuran Beban dalam Ekosistem DAYS

1. **Kesiapan Internal Pagi Hari (*Athlete Readiness 5P*):**
   Atlet menilai 5 parameter (skala 1–5) sebelum sesi dimulai: **Kualitas Tidur**, **Tingkat Energi**, **Nyeri Otot**, **Tingkat Stres**, dan **Kesiapan Mental**. Skor agregat menghasilkan zona lampu lalu lintas:
   - 🟢 **OPTIMAL (`>= 80%`):** Siap menjalani *sparring* penuh dan *HIIT*.
   - 🟡 **MODERATE (`60%–79%`):** Kurangi volume 30%, hindari kontak keras.
   - 🔴 **RED (`< 60%`):** Hentikan beban tinggi; alihkan ke pemulihan aktif atau evaluasi medis.
2. **Beban Latihan Internal (*Training Load AU*):**
   Setelah sesi selesai, atlet melaporkan *Session-RPE* (skala 1–10). Sistem menghitung beban sesi dalam satuan *Arbitrary Units (AU)*:
   $$\text{Training Load (AU)} = \text{Durasi Latihan (menit)} \times \text{Session-RPE}$$
3. **Rasio Beban Akut vs Kronis (*ACWR*):**
   Membandingkan beban 7 hari terakhir (*acute*) terhadap rata-rata beban 28 hari terakhir (*chronic*) untuk mendeteksi lonjakan beban mendadak (*spike* jika `ACWR > 1.5`).

---

## 2. Alur Umpan Balik Tertutup (*Closed-Loop Training*)

```mermaid
flowchart LR
    M["📱 Pagi: Atlet Isi Readiness 5P<br/>(DAYS Member /readiness)"] --> C["🧑‍🏫 Pelatih Cek Squad Board<br/>(DAYS Coach /readiness)"]
    C --> P["🏋️ Penyesuaian Menu Latihan<br/>(NORMAL / MODIFIED / REHAB)"]
    P --> E["🥊 Eksekusi Sesi & Checklist Drill<br/>(DAYS Member /materials)"]
    E --> R["📊 Input Session-RPE & Durasi<br/>(Hitung Load AU & ACWR)"]
    R --> C
```

Dengan siklus di atas, pelatih tidak lagi menebak kondisi atlet secara visual semata. Atlet yang kurang tidur menjelang ujian sekolah atau mengalami nyeri *ankle* ringan langsung terdeteksi sebelum melakukan *sparring* kontak penuh.

---

[← Daftar Isi](../_index.md) | [Daftar Isi](../_index.md) | [Subbab Selanjutnya: Arsitektur Periodisasi 12 Minggu →](02-arsitektur-periodisasi-12-minggu.md)
