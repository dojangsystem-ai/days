---
title: "Format Program Pembuatan Caption Tepat Sasaran & Menjual"
slug: "format-program-caption"
date: "2026-12-03"
author: "Content & System Engineering Agent"
tags: ["caption", "copywriting", "marketing", "framework", "agent", "days"]
category: "Marketing & Distribution"
status: "published"
---

# Format Program Pembuatan Caption Tepat Sasaran & Menjual

Dokumen ini menjadi standar input (*brief*) dan alur eksekusi untuk **Caption Copywriter Agent** di workspace ini ([`.agents/plugins/caption-copywriter/`](.agents/plugins/caption-copywriter/README.md)). Tujuannya memastikan setiap caption promosi yang dihasilkan selalu tajam ke target audiens, menonjolkan manfaat nyata, dan berakhir dengan CTA yang mendorong konversi.

---

## 1. Alur Kerja Program Caption

```mermaid
flowchart TD
    A["1. Isi Brief 7 Variabel"] --> B["2. Tentukan Awareness Stage Target"]
    B --> C{"Pilih Formula Copywriting"}
    C -->|"Masalah Mendesak"| D["PAS: Problem - Agitate - Solution"]
    C -->|"Transformasi Cepat"| E["BAB: Before - After - Bridge"]
    C -->|"Launch / Edukasi"| F["AIDA: Attention - Interest - Desire - Action"]
    C -->|"Promo / WA Direct"| G["4P: Picture - Promise - Prove - Push"]
    C -->|"Reels / TikTok / Carousel"| H["HVC: Hook - Value - CTA"]
    D --> I["3. Terjemahkan Fitur ke Manfaat Nyata"]
    E --> I
    F --> I
    G --> I
    H --> I
    I --> J["4. Susun 2-3 Variasi Angle + 3 Opsi Hook"]
    J --> K["5. Lolos Audit 6 Kriteria Konversi"]
    K --> L["Output Siap Posting"]
```

---

## 2. Template Input Brief (7 Variabel Wajib)

Salin dan isi blok YAML di bawah ini setiap kali ingin memerintahkan agent membuat caption baru:

```yaml
produk_atau_penawaran: "Nama produk / jasa / fitur / promo yang ditawarkan"
target_audiens: "Siapa pembacanya + peran mereka (mis. Owner Dojang, Pemilik UMKM F&B)"
awareness_stage: "problem-aware" # Pilihan: unaware | problem-aware | solution-aware | product-aware
masalah_utama: "Keluhan harian paling menyebalkan yang ingin mereka selesaikan"
tujuan_konversi: "Chat WhatsApp / Klik Link Bio / Komentar Keyword / Save & Share"
platform_dan_format: "Instagram Carousel" # IG Feed | IG Carousel | TikTok/Reels | WhatsApp Broadcast | LinkedIn
tone_of_voice: "Profesional praktis" # Profesional praktis | Santai akrab | Tegas otoritatif | Direct response
bukti_nyata:
  - "Fitur/keunggulan konkret yang sudah teruji"
  - "Demo gratis / garansi / panduan langkah demi langkah (hanya fakta nyata)"
cta_dan_kontak: "Balas 'MAU DEMO' ke WhatsApp 08159164543"
jumlah_variasi: 3
```

---

## 3. Panduan Pemilihan Formula & Platform

| Platform | Batas Hook Aman (*See More*) | Panjang Ideal | Formula Rekomendasi | Aturan Khusus |
| :--- | :--- | :--- | :--- | :--- |
| **IG Feed** | ≤ 125 karakter (~12 kata) | 120–250 kata | PAS / BAB / AIDA | Paragraf max 2 kalimat; 8–12 hashtag |
| **IG Carousel** | ≤ 125 karakter | 80–160 kata | HVC | Caption merangkum nilai + ajak swipe & Save |
| **TikTok / Reels / Shorts** | 0–3 detik (≤ 10 kata di layar) | 50–120 kata | HVC | Sertakan 3 hook video + alur script 30–45 detik |
| **WhatsApp Broadcast** | 2 baris pertama layar HP | 90–160 kata | 4P / PAS | Tanpa hashtag; gunakan `*tebal*` hemat; CTA balas kata kunci |
| **LinkedIn / Facebook** | ≤ 140–210 karakter | 150–300 kata | PAS / BAB | Nada analitis, fokus ROI, efisiensi, dan tata kelola |

---

## 4. Checklist Audit Sebelum Publikasi (*Conversion Gate*)

Setiap caption yang keluar dari agent wajib lolos 6 poin pemeriksaan berikut:

1. **Bebas Basa-Basi (*Zero Fluff*):** Tidak diawali kalimat klise (*"Di era digital ini..."*, *"Pernahkah Anda berpikir..."*).
2. **Lolos Potongan *See More*:** Hook pertama selesai dan memicu rasa ingin tahu dalam ≤ 12 kata.
3. **Berbasis Manfaat (*Benefit-Driven*):** Menjawab *"Apa untungnya buat saya?"* (hemat waktu, hemat biaya, minim error, naik omzet).
4. **Fakta Terverifikasi:** Tidak ada angka, diskon, atau testimoni karangan di luar data brief.
5. **Mudah Dipindai (*Scannable*):** Ada jeda antarparagraf, poin jelas, dan ritme baca cepat.
6. **Satu CTA Dominan:** Pembaca langsung tahu langkah berikutnya dan ke mana harus menghubungi.

---

## 5. Contoh Prompt Siap Pakai untuk Agent

### Contoh A: Produk Umum
```text
Gunakan skill caption-copywriter dengan brief berikut:
- Produk: Jasa Pembuatan Website Company Profile & Landing Page untuk Klinik Kecantikan
- Target: Pemilik klinik yang iklannya sering bocor karena calon pasien bingung cara booking
- Platform: Instagram Feed & WhatsApp Broadcast
- Tone: Profesional, meyakinkan, tidak kaku
- Bukti nyata: Selesai dalam 7 hari kerja, terintegrasi tombol booking WhatsApp langsung, gratis revisi desain 2x
- CTA: Chat WhatsApp 0812-xxxx-xxxx dengan format "KONSUL WEB"
Buatkan 3 angle berbeda beserta opsi hook-nya.
```

### Contoh B: Menggunakan Preset DAYS
```text
Pakai preset DAYS dari skill caption-copywriter.
Buatkan caption Instagram Carousel 5 slide + WhatsApp Broadcast untuk mempromosikan fitur Tagih SPP 1-Klik & Buku Panduan Owner Dojang, dengan CTA ke WhatsApp 08159164543.
```
