---
title: "Bab 1.2: Arsitektur Periodisasi Makro 12 Minggu & Mikrosiklus"
slug: "02-arsitektur-periodisasi-12-minggu"
date: "2026-12-22"
author: "System Architect Agent"
tags: ["book", "taekwondo", "periodization", "macrocycle", "microcycle", "days"]
category: "Technical Books"
status: "draft"
---

# Bab 1.2: Arsitektur Periodisasi Makro 12 Minggu & Mikrosiklus

Periodisasi adalah pengaturan terencana atas **volume** (jumlah set/durasi) dan **intensitas** (kecepatan, tenaga, dan target RPE) agar adaptasi fisiologis atlet mencapai puncak tepat pada minggu kejuaraan. Buku ini menggunakan model siklus makro **12 Minggu (3 Bulan)** yang kompatibel dengan kejuaraan tingkat daerah (*Kejurda / Porprov*) hingga nasional.

---

## 1. Peta 4 Fase Periodisasi Makro

```mermaid
flowchart LR
    GPP["🏗️ Fase 1: GPP (Minggu 1–4)<br/>General Preparation<br/>• Volume: Tinggi | Intensitas: Sedang<br/>• Target RPE: 5–6"] --> SPP["⚡ Fase 2: SPP (Minggu 5–8)<br/>Specific Preparation<br/>• Volume: Sedang-Tinggi | Intensitas: Tinggi<br/>• Target RPE: 7–8"]
    SPP --> PCP["🥊 Fase 3: PCP (Minggu 9–10)<br/>Pre-Competition & Sparring<br/>• Volume: Menurun | Intensitas: Puncak<br/>• Target RPE: 8–9"]
    PCP --> TPR["🎯 Fase 4: Tapering (Minggu 11–12)<br/>Peak & Weight Management<br/>• Volume Turun 40–60% | Sharpness<br/>• Target RPE: 4–5"]
```

> [!NOTE]
> **Catatan Keterangan Nomenklatur Diagram:**
> - **GPP (*General Preparation Phase*):** Fase persiapan umum untuk membangun fondasi aerobik, mobilitas, dan mekanik teknik dasar.
> - **SPP (*Specific Preparation Phase*):** Fase persiapan khusus untuk kecepatan reaksi, *power* eksplosif, dan sensitivitas sensor **PSS** (*Protector and Scoring System* — pelindung elektronik penghitung poin).
> - **PCP (*Pre-Competition Phase*):** Fase pra-kompetisi dengan intensitas puncak melalui simulasi partai **3×2 Menit** (*Best-of-3*) dan situasi **Golden Point** (poin penentu kemenangan saat skor imbang).
> - **Tapering (*Peak & Weight Management*):** Pengurangan volume latihan 40–60% menjelang tanding untuk memaksimalkan **Sharpness** (ketajaman & kecepatan refleks tanpa kelelahan otot) sekaligus menstabilkan berat badan masuk kelas tanding.
> - **Target RPE (*Rating of Perceived Exertion*):** Skala intensitas kelelahan subjektif atlet dari `1` (sangat ringan) sampai `10` (maksimal).
> - **S&C (*Strength & Conditioning*) / CNS (*Central Nervous System*):** Latihan penguatan fisik spesifik beladiri serta pemeliharaan kesegaran sistem saraf pusat agar waktu reaksi tidak melambat.

### Karakteristik & Fokus Tiap Fase

| Fase | Rentang Waktu | Fokus Utama Kyorugi & Poomsae | Fokus Kondisi Fisik (S&C) | Titik Tes Biomotor |
| :--- | :---: | :--- | :--- | :--- |
| **1. GPP** (*General Preparation*) | Minggu 1–4 | Koreksi mekanik dasar (`KYO-01`, `POO-01`, `POO-02`). | Kapasitas aerobik dasar (`VO2Max`), mobilitas panggul, pre-hab sendi (`PHY-04`, `PHY-05`). | **Pre-Test** (Minggu 1) |
| **2. SPP** (*Specific Preparation*) | Minggu 5–8 | Kecepatan kaki depan & pemicu sensor PSS (`KYO-02`, `KYO-03`), *tempo contrast* (`POO-03`). | Daya ledak *plyometric* (`PHY-02`), reaksi visual (`PHY-03`), mulai interval `HIIT`. | **Mid-Test** (Minggu 5) |
| **3. PCP** (*Pre-Competition*) | Minggu 9–10 | Simulasi ronde *Best-of-3* & *Golden Point* (`KYO-04`, `KYO-05`), jurus penuh di bawah kelelahan (`POO-04`, `POO-05`). | Kapasitas anaerobik laktat maksimal (`PHY-01`), pemeliharaan *power*. | **Pre-Comp Test** (Minggu 9) |
| **4. Tapering** (*Peak & Weigh-In*) | Minggu 11–12 | Drill pendek berkecepatan tinggi tanpa benturan keras (*sharpness*), visualisasi taktik. | Turunkan volume 40–60%, jaga *explosive snap* singkat, pantau berat badan & rehidrasi. | **Final Check** (Minggu 11) |

---

## 2. Aturan Pergeseran Volume vs Intensitas

1. **Prinsip Beban Bertahap (*Progressive Overload 3:1*):**
   Pada fase GPP dan SPP, naikkan beban mingguan maksimal **10–15% per minggu** selama 3 minggu berturut-turut, lalu berikan 1 minggu pemulihan (*deload week* dengan penurunan volume 25–30%) di Minggu 4 dan Minggu 8.
2. **Larangan Menambah Volume Mendadak di Fase PCP:**
   Pada Minggu 9–10, durasi latihan total harus mulai diturunkan meskipun intensitas *sparring* mencapai RPE 8–9. Tujuannya agar sistem saraf pusat (*CNS*) tetap segar dan waktu reaksi atlet tidak melambat.

---

## 3. Contoh Jadwal Mikrosiklus Mingguan (Fase SPP — Minggu ke-6)

Pola ini menggabungkan **4 sesi tatap muka di dojang** (dipantau via `DAYS Coach`) dan **2 sesi mandiri** (dikerjakan atlet via `DAYS Member` menu `/materials`):

| Hari | Lokasi / Mode | Fokus Sesi | Modul Latihan | Durasi | Target RPE | Target Load (AU) |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **Senin** | Dojang (Sore) | Kecepatan Kaki Depan & Kontrol Jarak PSS | `KYO-01` + `KYO-02` + `PHY-03` | 90 mnt | 7 | 630 AU |
| **Selasa** | Mandiri / Gym | *Explosive Power* & Proteksi ACL/Ankle | `PHY-02` + `PHY-04` + `PHY-05` | 60 mnt | 7 | 420 AU |
| **Rabu** | Dojang (Sore) | Kombinasi & *Counter-Attack* | `KYO-03` + `KYO-04` | 90 mnt | 8 | 720 AU |
| **Kamis** | Mandiri (Rumah) | Pemulihan Aktif, Mobilitas & Review Video | *Mobility Flow* + Video Lawan | 40 mnt | 4 | 160 AU |
| **Jumat** | Dojang (Sore) | Interval Anaerobik & Simulasi Ronde | `PHY-01` + `KYO-05` | 90 mnt | 9 | 810 AU |
| **Sabtu** | Dojang (Pagi) | Evaluasi Teknik / Simulasi Uji Tanding | `KYO-05` atau `POO-04` (*Scoring*) | 75 mnt | 8 | 600 AU |
| **Minggu** | *Rest Day* | Istirahat Total, Hidrasi & Evaluasi Tidur | *Readiness 5P Log* | — | — | 0 AU |

> **Total Beban Mingguan Target (Minggu 6):** `3.340 AU`. Jika rata-rata beban 4 minggu sebelumnya adalah `2.800 AU`, maka `ACWR = 3.340 / 2.800 = 1.19` (berada tepat di zona optimal `0.8 – 1.3`).

---

[← Bab 1.1: Filosofi Pembinaan](01-filosofi-pembinaan-dan-sports-science.md) | [Daftar Isi](../_index.md) | [Bab 2.1: Footwork, Jarak & Cut Kick PSS →](../02-teknik-dan-taktik-kyorugi-prestasi/01-footwork-jarak-dan-cut-kick-pss.md)
