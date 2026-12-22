---
title: "Bab 5.1: Protokol Pemulihan, Weight-Cut Aman & Readiness Guard"
slug: "01-manajemen-berat-badan-dan-pemulihan-cedera"
date: "2026-12-22"
author: "System Architect Agent"
tags: ["book", "taekwondo", "recovery", "weight-cut", "tapering", "injury-prevention", "days"]
category: "Technical Books"
status: "draft"
---

# Bab 5.1: Protokol Pemulihan, *Weight-Cut* Aman & *Readiness Guard*

Menjelang kejuaraan, dua penyebab terbesar kegagalan atlet di gelanggang adalah **cedera akibat beban latihan berlebih** dan **penurunan performa mendadak akibat *weight-cut* ekstrem** (dehidrasi mendadak H-1 timbang badan). Bab ini menetapkan standar keselamatan mutlak bagi pelatih dan atlet.

---

## 1. Protokol *Readiness Guard* (Adaptasi Program Otomatis)

Setiap pagi sebelum sesi dimulai, skor **Athlete Readiness 5P** di `DAYS Member` (`/readiness`) menentukan mode eksekusi program di `DAYS Coach`:

| Status Readiness | Skor 5P | Mode di Sistem | Tindakan Pelatih & Penggantian Menu Latihan |
| :--- | :---: | :--- | :--- |
| 🟢 **OPTIMAL** | `>= 80%` | `NORMAL` | Jalankan program penuh sesuai silabus fase berjalan (`KYO`, `POO`, `PHY`). |
| 🟡 **MODERATE** | `60% – 79%` | `MODIFIED_LIGHT` | Kurangi total volume latihan sebesar **30%**, nonaktifkan *full-contact sparring* (`KYO-05`), ganti ke *shadow drill* (`KYO-01`), teknik target pad ringan, dan pre-hab (`PHY-04`). |
| 🔴 **RED / CEDERA** | `< 60%` atau nyeri berat | `REHAB_OVERRIDE` | Hentikan seluruh latihan intensitas tinggi. Alihkan atlet ke **Program Pemulihan Aktif**: *foam rolling* 10 menit, *dynamic mobility* tanpa nyeri (`max 2/10`), analisis video taktik (`REC-02`), dan wajib *medical clearance* pelatih sebelum kembali ke matras keras. |

---

## 2. Manajemen Berat Badan (*Weight-Cut Protocol* Aman)

Pada nomor *Kyorugi*, penimbangan badan (*weigh-in*) menentukan keabsahan atlet bertanding. Mengurangi berat badan secara mendadak lewat sauna ekstrem atau puasa cairan berisiko menurunkan volume plasma darah, mempercepat kelelahan di ronde ke-2, serta meningkatkan risiko cedera otak saat benturan kepala.

### Aturan Penurunan Berat Badan per Fase

1. **Fase GPP – SPP (Minggu 1–8): Penurunan Lemak Bertahap**
   - Batas aman penurunan berat badan adalah **1% – 2% dari berat badan per minggu** melalui defisit kalori ringan (*high-protein, complex carbs*) sambil memantau `Body Fat %` (`BIO-06`) agar massa otot tetap terjaga.
   - Catat berat badan pagi di `DAYS Member` (`/readiness`) setiap hari setelah bangun tidur untuk melihat grafik tren mingguan.
2. **Fase PCP (Minggu 9–10): Stabilisasi Berat Target**
   - Selisih berat badan aktual dengan batas kelas tanding maksimal **2% – 3%** saat memasuki Minggu ke-10.
3. **Fase Tapering (Minggu 11–12 / H-7 ke H-1): *Low-Residue & Rehydration***
   - Gunakan manipulasi residu makanan ringan (*low-fiber / low-sodium control* pada H-3 s/d H-1) apabila selisih berat masih `0,5 – 1,5 kg`.
   - **Larangan Mutlak:** Dilarang melakukan dehidrasi aktif (*plastic sweat suit* / sauna) apabila skor *Readiness 5P* atlet berada di bawah `70%`.
   - **Protokol Pasca-Timbang Badan (*Post Weigh-In*):** Segera lakukan rehidrasi bertahap dengan cairan berelektrolit + karbohidrat mudah serap (*oral rehydration + buah/pisang*) dalam 2 jam pertama sebelum mengonsumsi makanan berat.

---

[← Bab 4.2: Protokol Tes Biomotor](../04-kondisi-fisik-dan-tes-biomotor/02-protokol-tes-biomotor-vo2max-dan-acwr.md) | [Daftar Isi](../_index.md) | [Subbab Selanjutnya: Panduan Operasional DAYS Coach & Member →](02-panduan-operasional-days-coach-dan-member.md)
