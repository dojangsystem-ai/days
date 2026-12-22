---
title: "Bab 4.2: Protokol Tes Biomotor: VO2Max, FSKT, Power, Agility & ACWR (BIO-01 – BIO-07)"
slug: "02-protokol-tes-biomotor-vo2max-dan-acwr"
date: "2026-12-22"
author: "System Architect Agent"
tags: ["book", "taekwondo", "vo2max", "fskt", "acwr", "biomotor", "sports-science", "days"]
category: "Technical Books"
status: "draft"
---

# Bab 4.2: Protokol Tes Biomotor: `VO2Max`, `FSKT`, *Power*, *Agility* & `ACWR` (`BIO-01` – `BIO-07`)

Program pelatihan yang baik wajib dapat dibuktikan secara kuantitatif. Pelatih melakukan **4 titik evaluasi resmi** dalam siklus 12 minggu (**Minggu 1 Pre-Test GPP**, **Minggu 5 Mid-Test SPP**, **Minggu 9 Pre-Comp PCP**, dan **Minggu 11 Final Check Tapering**) dan menginput hasilnya ke aplikasi `DAYS Coach`.

---

## 1. Standar Acuan Benchmark Atlet Prestasi (*Cadet / Junior / Senior*)

| Kode | Parameter Fisik | Alat / Tes Lapangan | Target Putra | Target Putri |
| :---: | :--- | :--- | :---: | :---: |
| `BIO-01` | **VO2Max (Aerobik)** | *Bleep Test* (20m) / *Yo-Yo IR1* | `≥ 54 ml/kg/min` | `≥ 47 ml/kg/min` |
| `BIO-02` | **Kecepatan & Daya Tahan Tendangan** | *FSKT-10s* & *FSKT-Multiple* (5×10 dtk) | `≥ 22 kicks/10s` *(Dec < 10%)* | `≥ 19 kicks/10s` *(Dec < 10%)* |
| `BIO-03` | **Daya Ledak Tungkai (*Power*)** | *Vertical Jump* / *Broad Jump* | `≥ 55 cm` *(Broad ≥ 245 cm)* | `≥ 44 cm` *(Broad ≥ 205 cm)* |
| `BIO-04` | **Kelincahan (*Agility*)** | *Agility T-Test* / *TSAT* | `≤ 9.6 detik` | `≤ 10.6 detik` |
| `BIO-05` | **Fleksibilitas & Keseimbangan** | *Sit-and-Reach*, *Side Split*, *Stork Stand* | `≥ +18 cm` · `Split ≤ 10 cm` | `≥ +22 cm` · `Split ≤ 5 cm` |
| `BIO-06` | **Komposisi Tubuh (*Body Fat %*)** | *Skinfold Caliper* / *BIA Scale* | `8% – 12%` *(Kyorugi)* | `15% – 20%` *(Kyorugi)* |
| `BIO-07` | **Beban Kronis & Pemulihan** | `ACWR` (otomatis) & *Resting HR* pagi | `ACWR 0.8–1.3` · `RHR < 60` | `ACWR 0.8–1.3` · `RHR < 64` |

---

## 2. Prosedur Pelaksanaan Tes di Lapangan (Step-by-Step)

### `BIO-01` — Pengukuran VO2Max (*20m Bleep Test / Yo-Yo IR1*)
1. Ukur lintasan datar sepanjang **20 meter** di GOR atau lapangan dengan dua garis penanda (*cone*) yang jelas.
2. Putar audio resmi *Multistage Fitness Test (Bleep Test)* atau *Yo-Yo IR1* (lebih mencerminkan pola *stop-and-go* Kyorugi karena memberi jeda jalan 5–10 detik antar *shuttle*).
3. Atlet berlari menyentuh garis tepat saat bunyi *bip*. Tes berhenti apabila atlet gagal mencapai garis 2 kali berturut-turut sebelum bunyi *bip*.
4. Catat **Level** dan **Shuttle** terakhir ke `DAYS Coach` — sistem otomatis mengonversi ke nilai `VO2Max (ml/kg/min)` secara seragam di *server*.

### `BIO-02` — Frequency Speed of Kick Test (*FSKT-10s* & *FSKT-Multiple*)
Tes emas khusus beladiri Taekwondo untuk mengukur kecepatan tendangan beruntun dan kelelahan anaerobik spesifik:
1. **FSKT-10s (Tunggal):** Atlet berdiri di depan target *standing bag* / pemegang *body pad* setinggi ulu hati. Saat aba-aba *"Mulai"*, atlet mengeksekusi *dollyo chagi* bergantian kiri-kanan secepat mungkin selama **10 detik**. Hanya tendangan setinggi ulu hati atau lebih dengan kontak bersih yang dihitung.
2. **FSKT-Multiple (5 Set):** Lakukan **5 set × 10 detik** tendangan maksimal dengan istirahat **10 detik** di antara setiap set.
3. Hitung **Kick Decrement Index (%)**:
   $$\text{Decrement (\%)} = 100 - \left(\frac{\text{Total Tendangan 5 Set}}{5 \times \text{Tendangan Set Terbaik}} \times 100\right)$$
   Semakin kecil persentase penurunannya (`< 10%`), semakin baik ketahanan anaerobik tendangan atlet hingga ronde ke-3.

### `BIO-03`, `BIO-04`, `BIO-05` — Power, Agility & Fleksibilitas
- **Vertical Jump (`BIO-03`):** Ukur selisih tinggi raihan jari saat berdiri diam vs raihan tertinggi saat melompat vertikal tanpa awalan (*Countermovement Jump*), ambil nilai terbaik dari 3 percobaan (istirahat 45 detik antar lompatan).
- **Agility T-Test (`BIO-04`):** Susun 4 *cone* membentuk huruf **T** (jarak lurus 9,14m/10 yard, jarak kiri-kanan masing-masing 4,57m/5 yard). Atlet *sprint* ke depan menyentuh *cone* tengah, *side-shuffle* ke kiri, *side-shuffle* ke kanan, kembali ke tengah, lalu lari mundur ke titik awal.
- **Fleksibilitas & Balance (`BIO-05`):** Ukur *Sit-and-Reach* (lutut lurus tanpa memantul, tahan 2 detik), jarak pangkal paha ke lantai saat *Side Split* (cm), dan durasi berdiri satu kaki dengan mata terbuka (*Stork Stand*, detik).

### `BIO-06` & `BIO-07` — Body Fat % & ACWR Load Monitoring
- **Komposisi Tubuh (`BIO-06`):** Ukur **Body Fat %** setiap 2–4 minggu di pagi hari sebelum makan agar pelatih bisa membedakan penurunan lemak tubuh dari kehilangan massa otot/cairan selama *weight management*.
- **ACWR (`BIO-07`):** Dihitung otomatis oleh backend DAYS dari laporan `Session-RPE` atlet:
  - `0.8 – 1.3` → **Zona Optimal** (adaptasi maksimal, risiko cedera rendah).
  - `1.31 – 1.5` → **Zona Waspada** (pantau nyeri otot & kualitas tidur).
  - `> 1.5` → **High Load Spike** (sistem mengirim peringatan ke pelatih dan menahan program intensitas tinggi).

---

[← Bab 4.1: Strength & Conditioning](01-strength-conditioning-dan-sistem-energi.md) | [Daftar Isi](../_index.md) | [Bab 5.1: Manajemen Berat Badan & Pemulihan Cedera →](../05-pemulihan-weight-cut-dan-ekosistem-days/01-manajemen-berat-badan-dan-pemulihan-cedera.md)
