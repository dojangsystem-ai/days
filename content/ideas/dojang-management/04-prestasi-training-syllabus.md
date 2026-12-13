---
title: "Silabus & Master Program Pelatihan Atlet Prestasi Taekwondo — DAYS"
slug: "dojang-management-prestasi-syllabus"
date: "2026-12-13"
author: "System Architect Agent"
tags: ["taekwondo", "prestasi", "kyorugi", "poomsae", "syllabus", "sports-science", "days"]
category: "Product Spec"
status: "draft"
priority: "P1"
complexity: "High"
estimated_effort: "2-3 weeks"
---

# 🥋 Silabus & Master Program Pelatihan Atlet Prestasi Taekwondo

> **Ekosistem:** DAYS ([dojang.warsootech.com](https://dojang.warsootech.com)) · **Modul Terkait:** [FR-09 Program Pelatihan](features/FR-09-athlete-training-program-and-materials.md) · [DAYS Coach](modules/days-coach/SHOWCASE.md) · [DAYS Member](modules/days-member/SHOWCASE.md)

Dokumen ini berisi **konten silabus standar pembinaan atlet prestasi** (usia Cadet, Junior, dan Senior) yang dirancang sebagai *Master Template* di `DAYS Admin` / `DAYS Coach` dan dijalankan oleh atlet melalui `DAYS Member` (`/materials` & `/readiness`).

---

## 1. Arsitektur Periodisasi Makro (12 Minggu Menuju Kejuaraan)

Silabus dibagi menjadi 4 fase berurutan untuk memaksimalkan performa puncak (*peak performance*) tepat pada hari pertandingan dan menekan risiko *overtraining*:

```mermaid
flowchart LR
    GPP["🏗️ Fase 1: GPP (Minggu 1–4)<br/>General Preparation<br/>• Aerobik & Kekuatan Dasar<br/>• Mobilitas & Teknik Fondasi<br/>Target RPE: 5–6"] --> SPP["⚡ Fase 2: SPP (Minggu 5–8)<br/>Specific Preparation<br/>• Kecepatan Reaksi & PSS<br/>• Power Eksplosif & Kombinasi<br/>Target RPE: 7–8"]
    SPP --> PCP["🥊 Fase 3: PCP (Minggu 9–10)<br/>Pre-Competition & Sparring<br/>• Simulasi Partai 3×2 Menit<br/>• Manajemen Skor & Golden Point<br/>Target RPE: 8–9"]
    PCP --> TPR["🎯 Fase 4: Tapering (Minggu 11–12)<br/>Peak & Weight Management<br/>• Volume Turun 40–60%<br/>• Sharpness & Rehidrasi Aman<br/>Target RPE: 4–5"]
```

---

## 2. Silabus 4 Pilar Pembinaan Prestasi

### Pilar 1: Kyorugi Prestasi (Tanding & Sensor PSS)

Fokus pada efisiensi energi, pembacaan jarak (*distance control*), kecepatan kaki depan (*cut kick*), dan ketahanan taktik di bawah aturan skor *Best-of-3 Rounds*.

| Kode Modul | Nama Materi & Drill | Fase | Set × Repetisi / Durasi | Target RPE | Tujuan Taktis |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `KYO-01` | **Dynamic Step & Distance Control** (*in-out bounce*, *switch stance*, *angle step*) | GPP–SPP | 4 set × 3 menit (rest 60 dtk) | 6 | Menjaga jarak aman di luar jangkauan lawan dan masuk seketika saat celah terbuka. |
| `KYO-02` | **Front-Leg Cut Kick & Sensor Trigger** (*miro chagi* & *yop chagi* pengunci jarak) | SPP | 5 set × 12 reps/kaki | 7 | Menghentikan serangan awal lawan dan memicu poin *body protector* (PSS). |
| `KYO-03` | **Double & Triple Combination Kick** (*dollyo-narae*, *cut-to-head*, *monkey kick*) | SPP–PCP | 4 set × 10 kombinasi/sisi | 8 | Mencetak poin beruntun saat lawan tertekan ke tepi arena (*boundary pressure*). |
| `KYO-04` | **Counter-Attack & Clinch Escape** (*dwi chagi* balik, *push-to-head*, keluar *clinch*) | SPP–PCP | 4 set × 2 menit (partner pad) | 8 | Mengonversi serangan lawan menjadi poin balik tanpa terkena *gam-jeom*. |
| `KYO-05` | **Tactical Round Simulation (Best-of-3)** (unggul 2 poin, tertinggal 30 dtk akhir, *Golden Point*) | PCP | 3 ronde × 2 menit (rest 60 dtk) | 9 | Melatih pengambilan keputusan di bawah kelelahan tinggi dan tekanan skor. |

---

### Pilar 2: Poomsae Prestasi (Recognized & Freestyle)

Fokus pada akurasi sudut (*accuracy*), keseimbangan (*balance*), pelepasan tenaga (*power & speed dynamics*), dan ritme pernapasan.

| Kode Modul | Nama Materi & Drill | Fase | Set × Repetisi / Durasi | Target RPE | Tujuan Teknis |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `POO-01` | **Stance Geometry & Weight Transfer** (*ap kubi*, *dwit kubi*, *beom seogi* garis lurus) | GPP | 4 set × 10 transisi/posisi | 5 | Menghilangkan goyangan bahu/pinggul dan memastikan distribusi bobot kaki tepat. |
| `POO-02` | **Slow-Motion Yop Chagi & Balance Hold** (tahan ekstensi tendangan samping di atas 110°) | GPP–SPP | 4 set × 8 reps (hold 5 dtk) | 6 | Memperkuat otot *gluteus medius* & *hip flexor* agar tendangan tinggi stabil tanpa jatuh. |
| `POO-03` | **Snap Power & Tempo Contrast** (kombinasi gerakan lambat berenergi vs ledakan cepat) | SPP | 5 set × 1 jurus terpecah (section) | 7 | Memenuhi rubrik presentasi *expression of energy* dan keseragaman irama. |
| `POO-04` | **Full Poomsae Under Fatigue** (eksekusi Taeguk 4–8 / Koryo–Taebaek setelah *sprint* 30 dtk) | PCP | 4 putaran × 1 jurus penuh | 8 | Menjaga ketenangan napas, stabilitas kuda-kuda, dan fokus saat detak jantung >165 bpm. |
| `POO-05` | **Freestyle Acrobatic & Sync Drill** (*jumping multi-kick*, *spinning kick*, sinkronisasi tim) | SPP–PCP | 4 set × 6 eksekusi | 8 | Konsistensi pendaratan aman dan keseragaman sudut pada kategori *Pair/Team*. |

---

### Pilar 3: Fisik & Strength Conditioning (S&C) Spesifik Beladiri

Dirancang untuk membangun tenaga ledak tanpa menambah massa otot berlebih (menjaga atlet tetap masuk batas kelas berat badan).

| Kode Modul | Nama Materi & Drill | Disiplin | Set × Repetisi / Durasi | Target RPE | Fokus Biomedis |
| :--- | :--- | :---: | :--- | :---: | :--- |
| `PHY-01` | **HIIT Tabata Kicking Intervals** (20 dtk tendangan maksimal / 10 dtk istirahat) | Kyorugi | 3 blok × 8 interval (rest 2 mnt) | 9 | Kapasitas anaerobik laktat menyerupai intensitas ronde kejuaraan. |
| `PHY-02` | **Plyometric Reactive Power** (*box jump*, *single-leg hop*, *hurdle bound*) | Semua | 4 set × 8 reps (rest 90 dtk) | 7 | Kecepatan *stretch-shortening cycle* untuk tolakan langkah dan tendangan lompat. |
| `PHY-03` | **Agility Ladder & Visual Light Reaction** (reaksi warna/peluit pelatih) | Semua | 4 set × 45 dtk | 7 | Memangkas waktu reaksi visual (*reaction time*) di bawah 250 ms. |
| `PHY-04` | **ACL & Ankle Injury Prevention** (*Nordic hamstring*, *Copenhagen plank*, *single-leg RDL*) | Semua | 3 set × 10 reps/sisi | 6 | Proteksi sendi lutut & pergelangan kaki dari cedera saat *pivoting* dan mendarat. |
| `PHY-05` | **Core Anti-Rotation & Balance** (*Pallof press*, *dead bug*, *hollow hold*) | Poomsae & Kyorugi | 3 set × 30–45 dtk | 6 | Transfer tenaga pinggul ke tendangan dan kestabilan tubuh saat kontak badan. |

---

### Pilar 4: Protokol Pemulihan, Weight-Cut & Readiness Guard

Terintegrasi langsung dengan fitur **Athlete Readiness 5P** di `DAYS Member` (`/readiness`) dan **Squad Readiness Board** di `DAYS Coach` (`/readiness`).

| Status Readiness Atlet | Skor 5P | Keputusan Otomatis di Aplikasi | Menu Program Pengganti (Mode Adaptasi) |
| :--- | :---: | :--- | :--- |
| 🟢 **OPTIMAL** | `>= 80%` | `NORMAL` — Jalankan program sesuai silabus penuh. | Seluruh modul `KYO`, `POO`, dan `PHY` intensitas target penuh. |
| 🟡 **MODERATE** | `60% – 79%` | `MODIFIED_LIGHT` — Kurangi volume 30%, hindari *full-contact sparring*. | Ganti `KYO-05` & `PHY-01` menjadi `KYO-01` (*shadow drill*), teknik target pad ringan, dan `PHY-04` (*stability*). |
| 🔴 **RED / CEDERA** | `< 60%` | `REHAB_OVERRIDE` — Hentikan beban tinggi, wajib *medical clearance* pelatih. | Alihkan ke **Program Pemulihan Aktif**: *foam rolling*, *dynamic mobility* 20 menit, latihan visualisasi video taktik, dan instruksi fisioterapi. |

> **Aturan Keselamatan Berat Badan (Weight-Cut Protocol):**  
> Penurunan berat badan menuju kelas tanding dibatasi maksimal **1–2% berat badan per minggu** pada fase GPP–SPP. Pada fase **Tapering (H-7)**, `DAYS Member` memantau selisih berat aktual vs target kelas di `/readiness`; dilarang keras melakukan dehidrasi sauna ekstrem saat skor Readiness < 70%.

---

## 2A. Protokol Pengukuran Parameter Fisik & Biomotor Atlet Prestasi

Untuk memvalidasi efektivitas latihan dari Fase GPP hingga Tapering secara objektif, pelatih wajib mengukur **7 parameter biomotor inti** berikut pada titik evaluasi: **Pre-Test (Minggu 1)**, **Mid-Test (Minggu 5)**, **Pre-Comp (Minggu 9)**, dan **Final Check (Minggu 11)**.

### A. Matriks Tes Lapangan & Target Acuan Prestasi (Cadet / Junior / Senior)

| Kode Tes | Parameter Fisik | Metode / Protokol Ukur di Dojang | Target Acuan Putra | Target Acuan Putri | Relasi Pilar Silabus |
| :---: | :--- | :--- | :---: | :---: | :--- |
| `BIO-01` | **VO2Max (Aerobik & Pemulihan)** | **Bleep Test** (20m *Shuttle Run*) atau **Yo-Yo IR1** (diinput level & shuttle, sistem konversi ke `ml/kg/min`) | `≥ 54 ml/kg/min` *(Yo-Yo IR1 ≥ Level 17.4)* | `≥ 47 ml/kg/min` *(Yo-Yo IR1 ≥ Level 15.6)* | Fase GPP → SPP (`KYO-05`, `PHY-01`) |
| `BIO-02` | **Kecepatan & Daya Tahan Tendangan (*Taekwondo-Specific*)** | **FSKT-10s** (*Dollyo Chagi* bergantian 10 dtk) & **FSKT-Multiple** (5×10 dtk, rest 10 dtk → *Kick Decrement Index*) | `≥ 22 kicks/10s` *(Decrement < 10%)* | `≥ 19 kicks/10s` *(Decrement < 10%)* | `KYO-02`, `KYO-03`, `PHY-01` |
| `BIO-03` | **Daya Ledak Tungkai (*Explosive Power*)** | **Vertical Jump** (*CMJ / Sargent Jump*, cm) atau **Standing Broad Jump** (cm) | `≥ 55 cm` *(Broad ≥ 245 cm)* | `≥ 44 cm` *(Broad ≥ 205 cm)* | `PHY-02`, `POO-05` |
| `BIO-04` | **Kelincahan & Reaksi (*Agility*)** | **T-Test** (detik) atau **TSAT** (*Taekwondo Specific Agility Test*, detik) | `T-Test ≤ 9.6 dtk` | `T-Test ≤ 10.6 dtk` | `KYO-01`, `PHY-03` |
| `BIO-05` | **Fleksibilitas & Keseimbangan (*ROM & Balance*)** | **Sit-and-Reach** (cm), jarak **Side Split** ke lantai (cm), & **Single-Leg Stork Stand** (detik) | `Sit-Reach ≥ +18 cm` · `Split ≤ 10 cm` | `Sit-Reach ≥ +22 cm` · `Split ≤ 5 cm` | `POO-02`, *Head-Kick* Kyorugi |
| `BIO-06` | **Komposisi Tubuh (*Body Fat % & Lean Mass*)** | **Skinfold Caliper** (4–7 titik) atau timbangan **BIA** (melengkapi `weight_kg` & `height_cm`) | `8% – 12%` *(Kyorugi Prestasi)* | `15% – 20%` *(Kyorugi Prestasi)* | *Weight-Cut* Aman & Tapering |
| `BIO-07` | **Beban Kronis & Pemulihan (*ACWR & RHR*)** | **ACWR** = Beban 7 hari ÷ Rata-rata 28 hari (dari `Session-RPE × Durasi`) + **Resting Heart Rate (RHR)** pagi (bpm) | `ACWR 0.8 – 1.3` · `RHR < 60 bpm` | `ACWR 0.8 – 1.3` · `RHR < 64 bpm` | *Injury Guard* & `Readiness 5P` |

> **Catatan Formula Otomatis di Backend:**
> - **VO2Max (Bleep Test):** Sistem mengonversi input `bleep_level` dan `bleep_shuttle` menggunakan persamaan standar Léger / Ramsbottom secara *server-side* agar konsisten antar cabang dojang.
> - **Kick Decrement Index (FSKT-Multiple):** `100 - ((Total Tendangan 5 Set / (5 × Tendangan Terbaik)) × 100)` (%). Semakin kecil angkanya, semakin baik daya tahan anaerobik tendangan atlet.
> - **ACWR Guard:** Jika `ACWR > 1.5`, `DAYS Coach` otomatis memunculkan peringatan *High Injury Risk (Load Spike)* pada atlet tersebut.

### B. Contoh Payload Tes Fisik Berkala (Kompatibel dengan `FR-09` API 4.6)

```json
{
  "assessment_phase": "MID_TEST_SPP",
  "assessment_date": "2026-12-13",
  "vo2max_method": "BLEEP_TEST",
  "bleep_level": 11,
  "bleep_shuttle": 6,
  "fskt_10s_kicks": 23,
  "fskt_multi_total_kicks": 106,
  "fskt_multi_best_set": 23,
  "vertical_jump_cm": 56.5,
  "agility_t_test_sec": 9.45,
  "sit_and_reach_cm": 19.0,
  "side_split_floor_gap_cm": 6.0,
  "stork_balance_sec": 48.0,
  "body_fat_pct": 10.4,
  "resting_heart_rate_bpm": 54,
  "coach_notes": "Peningkatan VO2Max +3.2 poin dibanding Pre-Test GPP; siap masuk simulasi ronde penuh."
}
```

---

## 3. Contoh Jadwal Mikrosiklus Mingguan (Fase SPP — Minggu ke-6)

Jadwal ini memadukan sesi tatap muka di dojang (dipantau via `DAYS Coach`) dan tugas latihan mandiri di rumah (diakses via `DAYS Member` menu `/materials`):

| Hari | Lokasi / Mode | Fokus Sesi | Modul Silabus | Durasi | Target RPE | Target Load (AU) |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **Senin** | Dojang (Sesi Sore) | Kecepatan Kaki Depan & Taktik PSS | `KYO-01` + `KYO-02` + `PHY-03` | 90 mnt | 7 | 630 AU |
| **Selasa** | Mandiri / Gym | *Explosive Power* & Proteksi Sendi | `PHY-02` + `PHY-04` + `PHY-05` | 60 mnt | 7 | 420 AU |
| **Rabu** | Dojang (Sesi Sore) | Kombinasi & *Counter-Attack* | `KYO-03` + `KYO-04` | 90 mnt | 8 | 720 AU |
| **Kamis** | Mandiri (Rumah) | Pemulihan Aktif, Mobilitas & Video Review | *Mobility* + Review Video Lawan | 40 mnt | 4 | 160 AU |
| **Jumat** | Dojang (Sesi Sore) | Anaerobik Interval & Simulasi Ronde | `PHY-01` + `KYO-05` | 90 mnt | 9 | 810 AU |
| **Sabtu** | Dojang (Sesi Pagi) | Evaluasi Teknik / Simulasi Uji Tanding | `KYO-05` atau `POO-04` (Scoring) | 75 mnt | 8 | 600 AU |
| **Minggu** | *Rest Day* | Istirahat Total & Refleksi Nutrisi/Tidur | *Readiness 5P Log* | — | — | 0 AU |

---

## 4. Seed Data JSON Siap Pakai (Kompatibel dengan API `FR-09`)

Payload berikut dapat langsung digunakan oleh backend seeder maupun endpoint `POST /api/v1/coach/training-programs` (lihat [FR-09 Bagian 4.1](features/FR-09-athlete-training-program-and-materials.md#L170-L220)) untuk mengisi *Master Template* Atlet Prestasi:

```json
{
  "title": "Silabus Prestasi Kyorugi — Fase SPP (Minggu 6)",
  "discipline": "KYORUGI",
  "level": "PRESTASI",
  "is_master_template": true,
  "duration_weeks": 4,
  "sessions": [
    {
      "week_number": 6,
      "day_number": 1,
      "session_title": "Senin: Kecepatan Kaki Depan & Kontrol Jarak PSS",
      "target_duration_min": 90,
      "target_rpe": 7,
      "coach_notes": "Pantau status Readiness 5P sebelum sesi. Atlet kuning/merah dialihkan ke shadow drill.",
      "drills": [
        {
          "order_index": 1,
          "drill_name": "KYO-01: Dynamic Step & Distance Control",
          "category": "TECHNIQUE",
          "sets": 4,
          "reps_or_duration": "3 menit",
          "rest_seconds": 60,
          "media_url": "https://storage.dojang.warsootech.com/templates/kyo-01-distance.mp4",
          "instructions": "Pertahankan posisi guard tertutup saat melakukan bounce dan switch stance."
        },
        {
          "order_index": 2,
          "drill_name": "KYO-02: Front-Leg Cut Kick & Sensor Trigger",
          "category": "TECHNIQUE",
          "sets": 5,
          "reps_or_duration": "12 reps/kaki",
          "rest_seconds": 60,
          "media_url": "https://storage.dojang.warsootech.com/templates/kyo-02-cutkick.mp4",
          "instructions": "Angkat lutut tinggi terlebih dahulu sebelum mendorong telapak kaki ke target dada."
        },
        {
          "order_index": 3,
          "drill_name": "PHY-03: Agility Ladder & Visual Light Reaction",
          "category": "STRENGTH",
          "sets": 4,
          "reps_or_duration": "45 detik",
          "rest_seconds": 45,
          "media_url": "https://storage.dojang.warsootech.com/templates/phy-03-agility.mp4",
          "instructions": "Bereaksi langsung pada isyarat warna/peluit pelatih tanpa jeda ragu."
        }
      ]
    },
    {
      "week_number": 6,
      "day_number": 2,
      "session_title": "Selasa (Mandiri): Explosive Power & Proteksi ACL/Ankle",
      "target_duration_min": 60,
      "target_rpe": 7,
      "coach_notes": "Dikerjakan atlet secara mandiri lalu laporkan Session-RPE di menu Readiness Member.",
      "drills": [
        {
          "order_index": 1,
          "drill_name": "PHY-02: Plyometric Reactive Power (Box Jump & Hop)",
          "category": "STRENGTH",
          "sets": 4,
          "reps_or_duration": "8 reps",
          "rest_seconds": 90,
          "media_url": "https://storage.dojang.warsootech.com/templates/phy-02-plyo.mp4",
          "instructions": "Mendarat lembut dengan lutut sejajar ujung jari kaki (hindari lutut masuk ke dalam)."
        },
        {
          "order_index": 2,
          "drill_name": "PHY-04: ACL & Ankle Injury Prevention",
          "category": "MOBILITY",
          "sets": 3,
          "reps_or_duration": "10 reps/sisi",
          "rest_seconds": 45,
          "media_url": "https://storage.dojang.warsootech.com/templates/phy-04-acl.mp4",
          "instructions": "Lakukan gerakan single-leg RDL dan plank secara terkontrol."
        }
      ]
    }
  ]
}
```

---

## Navigasi Dokumen

[← FR-09: Program Pelatihan Atlet](features/FR-09-athlete-training-program-and-materials.md) | [Ikhtisar Sistem](00-overview.md) | [Showcase Coach](modules/days-coach/SHOWCASE.md) | [Showcase Member](modules/days-member/SHOWCASE.md)
