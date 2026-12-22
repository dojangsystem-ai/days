---
title: "Bab 5.2: Panduan Operasional DAYS Coach & DAYS Member di Lapangan"
slug: "02-panduan-operasional-days-coach-dan-member"
date: "2026-12-22"
author: "System Architect Agent"
tags: ["book", "taekwondo", "days-coach", "days-member", "workflow", "sop", "days"]
category: "Technical Books"
status: "draft"
---

# Bab 5.2: Panduan Operasional `DAYS Coach` & `DAYS Member` di Lapangan

Seluruh metodologi dalam buku ini terhubung langsung ke alur kerja digital pada aplikasi **DAYS Coach** (untuk Pelatih) dan **DAYS Member** (untuk Atlet), sesuai spesifikasi [FR-03](../../features/FR-03-coach-scanner-and-scoring.md), [FR-04](../../features/FR-04-athlete-readiness-and-member-hub.md), dan [FR-09](../../features/FR-09-athlete-training-program-and-materials.md).

---

## 1. Alur Kerja Harian (*Daily Training Loop*)

```mermaid
sequenceDiagram
    actor Atlet as 📱 Atlet (DAYS Member)
    actor Pelatih as 🧑‍🏫 Pelatih (DAYS Coach)
    participant Engine as ⚙️ DAYS Sports Science

    Note over Atlet: Pagi Hari (Sebelum Sesi)
    Atlet->>Engine: Isi Readiness 5P + Berat Badan (/readiness)
    Engine-->>Pelatih: Update Squad Board (🟢 / 🟡 / 🔴)

    Note over Pelatih: Persiapan & Lapangan
    Pelatih->>Engine: Cek Readiness & Assign / Adaptasi Program (/programs)
    Pelatih->>Atlet: Scan QR Absensi Kelas (/scan)
    Pelatih->>Engine: Catat Skor Simulasi Kyorugi / Poomsae (/scoring)

    Note over Atlet: Pasca Latihan / Sesi Mandiri
    Atlet->>Engine: Centang Drill Selesai (/materials) + Input Session-RPE
    Engine-->>Pelatih: Hitung Load AU & Peringatan ACWR (> 1.5)
```

---

## 2. Daftar Periksa Operasional Pelatih (`DAYS Coach`)

| Tahap | Menu di `DAYS Coach` | Langkah Pelatih di Lapangan |
| :--- | :--- | :--- |
| **1. Awal Siklus (Minggu 1)** | `/programs/templates` | Kloning *Master Template* fase **GPP**, tetapkan target kelas & tanggal kejuaraan, lalu *assign* ke skuad prestasi. |
| **2. Evaluasi Fisik Berkala** | `/readiness/member/:id` | Input hasil **Pre-Test (M1)**, **Mid-Test (M5)**, **Pre-Comp (M9)**, dan **Final Check (M11)** untuk `VO2Max`, `FSKT-10s`, `Vertical Jump`, `Agility`, `Flexibility`, & `Body Fat %`. |
| **3. Sebelum Sesi Harian** | `/readiness` | Tinjau lampu lalu lintas skuad. Pastikan atlet berstatus 🟡 atau 🔴 tidak masuk grup *sparring* keras; aktifkan mode `REHAB_OVERRIDE` bila perlu. |
| **4. Saat Latihan Berjalan** | `/scan` & `/scoring` | Lakukan scan QR absensi murid (`< 1 detik/atlet`) dan catat skor simulasi *Kyorugi* / *Poomsae* pada sesi PCP agar riwayat poin terdokumentasi. |
| **5. Evaluasi Mingguan** | `/readiness/member/:id` | Cek grafik **ACWR**. Jika rasio melewati `1.5`, turunkan volume minggu depan sebesar 20–30% sebelum terjadi cedera. |

---

## 3. Daftar Periksa Operasional Atlet (`DAYS Member`)

| Tahap | Menu di `DAYS Member` | Langkah Atlet |
| :--- | :--- | :--- |
| **1. Pagi Hari** | `/readiness` | Isi skor **Readiness 5P** dan timbang berat badan pagi (wajib rutin terutama pada fase PCP & Tapering). |
| **2. Tiba di Dojang** | `/checkin` | Tunjukkan QR Code kehadiran ke pelatih (atau ajukan izin tidak hadir melalui aplikasi bila sakit/halangan). |
| **3. Sesi Mandiri / Rumah** | `/materials` | Buka tab **"Program Saya"**, pelajari panduan teknik & video drill (`KYO`, `POO`, `PHY`) sesuai fase mingguan, dan centang setiap drill yang selesai. |
| **4. Selesai Latihan** | `/materials` → `/readiness` | Tekan *"Tandai Sesi Selesai"*, masukkan durasi aktual & skala usaha **Session-RPE (1–10)** agar beban latihan (`AU`) tersinkronisasi ke pelatih. |
| **5. Pantau Progres** | `/physical-history` | Tinjau kenaikan `VO2Max`, `FSKT-10s`, *Power*, dan posisi `Body Fat %` dari *Pre-Test* hingga menjelang kejuaraan. |

---

[← Bab 5.1: Manajemen Berat Badan & Pemulihan](01-manajemen-berat-badan-dan-pemulihan-cedera.md) | [Daftar Isi](../_index.md) | [Selesai: Kembali ke Daftar Isi →](../_index.md)
