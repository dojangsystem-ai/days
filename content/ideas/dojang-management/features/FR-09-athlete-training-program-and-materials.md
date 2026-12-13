---
title: "FR-09: Program Pelatihan Atlet, Kurikulum Drill & Integrasi Beban Latihan"
slug: "dojang-management-fr-09"
date: "2026-12-13"
author: "System Architect Agent"
tags: ["training-program", "curriculum", "sports-science", "coach", "athlete", "days"]
category: "Product Spec"
status: "draft"
priority: "P1"
complexity: "High"
estimated_effort: "3-4 weeks"
---

# FR-09: Program Pelatihan Atlet, Kurikulum Drill & Integrasi Beban Latihan

> **Sistem:** DAYS ([dojang.warsootech.com](https://dojang.warsootech.com)) · **Silabus & Seed Data Prestasi:** [04-prestasi-training-syllabus.md](../04-prestasi-training-syllabus.md)

Dokumen ini mendefinisikan spesifikasi fitur **Program Pelatihan Atlet & Materi Drill Terstruktur** pada ekosistem DAYS dengan pola **Producer–Consumer**:
1. **Producer & Manager (`DAYS Coach`):** Pelatih menyusun materi/drill, merancang periodisasi program latihan (Kyorugi, Poomsae, Fisik/S&C, Pemulihan), menugaskan program ke kelas atau atlet spesifik, dan menyesuaikan intensitas secara otomatis berdasarkan status *Athlete Readiness 5P*.
2. **Consumer & Tracker (`DAYS Member`):** Atlet mengakses program dan materi video/panduan latihan pada menu Materi Belajar (`/materials`), menandai penyelesaian sesi/drill, dan mencatat *Session-RPE* pasca-latihan ke `/readiness`.
3. **Master Governance (`DAYS Admin` — Opsional Lintas Cabang):** Pengurus/Head Coach mengelola *Master Template Program Dojang* serta pemetaan program default pada master kelas (`/classes`).

```mermaid
flowchart LR
    ADM["🥋 DAYS Admin<br/>(Master Template & Pemetaan Kelas)<br/>/classes · /training-templates"] -->|Template Standar Dojang| CCH["🧑‍🏫 DAYS Coach<br/>(Susun Program, Drill & Assign Atlet)<br/>/curriculum · /programs"]
    CCH -->|Penugasan Program & Drill| MBR["📱 DAYS Member<br/>(Akses Materi & Checklist Latihan)<br/>/materials · /schedules"]
    MBR -->|Log Selesai + Session-RPE| RDY["💪 Sports Science Engine<br/>(Kalkulasi Beban & Readiness 5P)"]
    RDY -->|Alert Kuning/Merah & Rehab| CCH
```

---

## 1. User Story

- **As a** Pelatih / Pembina Prestasi (`DAYS Coach`),
  **I want to** menyusun program pelatihan atlet (berbasis mingguan/siklus, lengkap dengan materi teknik, video drill, target volume/repetisi, dan target intensitas RPE) serta menugaskannya ke kelas atau atlet individual sesuai kondisi *Readiness* terkini,
  **So that** pembinaan atlet terstruktur menuju target kejuaraan, beban latihan terkontrol untuk mencegah *overtraining*, dan seluruh pelatih di dojang memiliki panduan latihan yang seragam.

- **As an** Atlet / Murid (`DAYS Member`),
  **I want to** melihat materi program pelatihan yang ditugaskan oleh pelatih saya di aplikasi Member, mempelajari panduan tekniknya saat berlatih di dojang maupun mandiri di rumah, serta mencatat penyelesaian sesi beserta skor *Session-RPE*,
  **So that** saya tahu persis porsi latihan harian/mingguan yang harus dijalankan tanpa kebingungan dan progres latihan saya langsung terpantau pelatih.

- **As a** Pemilik Dojang / Head Coach (`DAYS Admin`),
  **I want to** menyimpan *Master Template Program* standar dojang dan menautkannya ke kategori kelas latihan (misalnya *Kelas Prestasi Kyorugi* atau *Kelas Poomsae*),
  **So that** kualitas pembinaan tetap konsisten meskipun ditangani oleh beberapa pelatih atau pelatih pengganti di cabang berbeda.

---

## 2. Acceptance Criteria (Gherkin)

```gherkin
Feature: Athlete Training Program, Drill Materials & Readiness Loop

  Scenario: Pelatih menyusun program pelatihan dan menugaskannya ke kelas/atlet
    Given pelatih telah login di aplikasi DAYS Coach dan membuka menu "/programs"
    When pelatih membuat program "Persiapan Porprov Kyorugi - Minggu 1" untuk disiplin "KYORUGI"
    And menambahkan modul drill "Footwork Step & Double Roundhouse Kick" dengan target 4 set x 12 repetisi dan target RPE 7
    And menugaskan program tersebut ke 5 atlet pada kelompok "Kelas Prestasi Kyorugi"
    Then sistem menyimpan program dan membuat penugasan aktif untuk ke-5 atlet tersebut
    And aplikasi DAYS Member pada masing-masing atlet menampilkan program pada menu "/materials" tab "Program Saya"

  Scenario: Penyesuaian otomatis (Readiness Guard) saat atlet berstatus Merah
    Given atlet "Bima" ditugaskan pada program intensitas tinggi dengan target RPE 8
    When di pagi hari Bima mengisi Athlete Readiness 5P di "/readiness" dan menghasilkan skor 52% (status RED / cedera pergelangan kaki)
    Then sistem menandai sesi latihan Bima hari ini dengan peringatan "ADAPTATION_REQUIRED" pada Squad Readiness Board pelatih
    And pelatih dapat memilih opsi "Alihkan ke Program Pemulihan/Rehab" dalam 1 klik
    And aplikasi DAYS Member milik Bima menampilkan instruksi latihan pemulihan menggantikan drill sparring berat

  Scenario: Atlet menyelesaikan sesi program dan mencatat Session-RPE
    Given atlet membuka menu "/materials" tab "Program Saya" di aplikasi DAYS Member
    When atlet menyelesaikan seluruh item drill pada sesi "Hari 1: Speed & Agility" dan menekan tombol "Tandai Sesi Selesai"
    And atlet mengisi skala usaha aktual (Session-RPE) bernilai 7 dengan durasi 75 menit
    Then sistem menghitung beban latihan internal (Training Load = 7 x 75 = 525 AU)
    And sistem memperbarui progres penyelesaian program atlet menjadi "1/4 Sesi Selesai"
    And data Training Load tersinkronisasi ke grafik perkembangan atlet di "/readiness/member/:id" milik pelatih

  Scenario: Admin Dojang mendistribusikan Master Template Program ke seluruh cabang
    Given Super Admin atau Head Coach berada di menu "/training-templates" pada DAYS Admin
    When Admin mempublikasikan template "Kurikulum Dasar Sabuk Kuning - Geup 8" sebagai standar dojang
    Then seluruh pelatih tetap dan pelatih pengganti di semua lokasi cabang dapat mengkloning template tersebut di DAYS Coach tanpa menyusun materi dari nol

  Scenario: Pelatih mencatat tes parameter fisik berkala (VO2Max & Biomotor) dan sistem mendeteksi lonjakan ACWR
    Given pelatih membuka profil atlet "Bima" di "/readiness/member/:id" pada aplikasi DAYS Coach untuk Mid-Test Fase SPP
    When pelatih memasukkan hasil Bleep Test (Level 11 Shuttle 6), FSKT-10s (23 tendangan), Vertical Jump (56.5 cm), dan Body Fat (10.4%)
    Then sistem menghitung VO2Max terstandar secara otomatis di server dan menyimpannya ke riwayat asesmen atlet
    And sistem menghitung ACWR mingguan atlet dari histori Session-RPE 28 hari terakhir
    And jika ACWR melebihi ambang 1.5, sistem menampilkan peringatan "HIGH_LOAD_SPIKE" agar pelatih menurunkan volume minggu berikutnya
```

---

## 3. Arsitektur Data & Skema Database (ERD)

Modul ini memperluas skema database pada [01-architecture-and-techstack.md](../01-architecture-and-techstack.md#L74-L262) dengan tabel terpisah untuk katalog template, program aktif pelatih, detail drill, dan log kepatuhan atlet:

```mermaid
erDiagram
    dojangs ||--o{ training_programs : owns
    coach_profiles ||--o{ training_programs : authors
    classes ||--o{ training_programs : defaults_to
    training_programs ||--o{ training_sessions : structures
    training_sessions ||--o{ program_drills : contains

    training_programs ||--o{ athlete_program_assignments : assigns
    member_profiles ||--o{ athlete_program_assignments : receives
    athlete_program_assignments ||--o{ session_completion_logs : tracks
    training_sessions ||--o{ session_completion_logs : logs_for
    athlete_readiness_logs ||--o| session_completion_logs : correlates_with
    member_profiles ||--o{ athlete_physical_assessments : evaluated_in
    coach_profiles ||--o{ athlete_physical_assessments : records

    training_programs {
        uuid id PK
        uuid dojang_id FK
        uuid author_coach_id FK
        uuid class_id FK
        string title
        string discipline "KYORUGI | POOMSAE | PHYSICAL_SC | RECOVERY"
        string level "BASIC | INTERMEDIATE | PRESTASI | REHAB"
        boolean is_master_template
        integer duration_weeks
        string status "DRAFT | ACTIVE | ARCHIVED"
        timestamp created_at
    }

    training_sessions {
        uuid id PK
        uuid program_id FK
        integer week_number
        integer day_number
        string session_title
        integer target_duration_min
        integer target_rpe "1-10"
        text coach_notes
    }

    program_drills {
        uuid id PK
        uuid session_id FK
        integer order_index
        string drill_name
        string category "TECHNIQUE | SPARRING | STRENGTH | MOBILITY"
        integer sets
        string reps_or_duration
        integer rest_seconds
        string media_url
        text instructions
    }

    athlete_program_assignments {
        uuid id PK
        uuid program_id FK
        uuid member_id FK
        uuid assigned_by_coach_id FK
        date start_date
        date end_date
        string adaptation_mode "NORMAL | MODIFIED_LIGHT | REHAB_OVERRIDE"
        string status "ACTIVE | PAUSED | COMPLETED"
    }

    session_completion_logs {
        uuid id PK
        uuid assignment_id FK
        uuid session_id FK
        uuid readiness_log_id FK
        integer actual_duration_min
        integer actual_rpe "1-10"
        integer calculated_load_au
        text athlete_feedback
        timestamp completed_at
    }

    athlete_physical_assessments {
        uuid id PK
        uuid member_id FK
        uuid coach_id FK
        string assessment_phase "PRE_TEST_GPP | MID_TEST_SPP | PRE_COMP_PCP | FINAL_TAPER"
        date assessment_date
        string vo2max_method "BLEEP_TEST | YOYO_IR1 | DIRECT_LAB"
        float calculated_vo2max
        integer fskt_10s_kicks
        float fskt_decrement_pct
        float vertical_jump_cm
        float agility_t_test_sec
        float sit_and_reach_cm
        float side_split_floor_gap_cm
        float stork_balance_sec
        float body_fat_pct
        integer resting_heart_rate_bpm
        float acwr_ratio_snapshot
        text coach_notes
    }
```

---

## 4. Spesifikasi Endpoint API

### 4.1 `POST /api/v1/coach/training-programs`

- **Deskripsi:** Pelatih membuat program pelatihan beserta daftar sesi dan drill teknik/fisik.
- **Role:** `COACH`, `HEAD_COACH`, `DOJANG_ADMIN`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`
  - `Content-Type: application/json`

#### Request Payload:
```json
{
  "title": "Persiapan Porprov Kyorugi - Siklus Kecepatan",
  "discipline": "KYORUGI",
  "level": "PRESTASI",
  "class_id": "2c4d9f10-8a11-4e7b-910a-7f8a1b2c3d4e",
  "is_master_template": false,
  "duration_weeks": 4,
  "sessions": [
    {
      "week_number": 1,
      "day_number": 1,
      "session_title": "Speed Footwork & Double Kick Reaction",
      "target_duration_min": 75,
      "target_rpe": 7,
      "coach_notes": "Fokus pada kecepatan transisi kaki depan dan kontrol jarak.",
      "drills": [
        {
          "order_index": 1,
          "drill_name": "Dynamic Hip Mobility & Ankle Warmup",
          "category": "MOBILITY",
          "sets": 2,
          "reps_or_duration": "5 menit",
          "rest_seconds": 30,
          "media_url": "https://storage.dojang.warsootech.com/drills/hip-warmup.mp4",
          "instructions": "Jaga postur tegak saat melakukan leg swing."
        },
        {
          "order_index": 2,
          "drill_name": "Double Dollyo Chagi Target Pad",
          "category": "TECHNIQUE",
          "sets": 4,
          "reps_or_duration": "12 reps/kaki",
          "rest_seconds": 60,
          "media_url": "https://storage.dojang.warsootech.com/drills/double-dollyo.mp4",
          "instructions": "Eksekusi tendangan kedua sebelum kaki pertama menyentuh matras."
        }
      ]
    }
  ]
}
```

#### Response Payloads:

##### `201 Created` (Program Berhasil Dibuat):
```json
{
  "status": "success",
  "message": "Program pelatihan berhasil dibuat.",
  "data": {
    "program_id": "8a1c3f44-91a2-40d2-8e11-5a22bb901f10",
    "title": "Persiapan Porprov Kyorugi - Siklus Kecepatan",
    "discipline": "KYORUGI",
    "level": "PRESTASI",
    "total_sessions": 1,
    "status": "ACTIVE",
    "created_at": "2026-12-13T10:15:00Z"
  }
}
```

##### `400 Bad Request` (Validasi Gagal):
```json
{
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Field target_rpe harus berada di rentang 1 hingga 10 dan minimal memiliki 1 drill per sesi."
}
```

##### `401 Unauthorized`:
```json
{
  "status": "error",
  "code": "UNAUTHORIZED",
  "message": "Token autentikasi tidak valid atau telah kedaluwarsa."
}
```

##### `403 Forbidden`:
```json
{
  "status": "error",
  "code": "FORBIDDEN_ROLE",
  "message": "Akun dengan tipe RESTRICTED hanya dapat mengakses jadwal kelas yang ditugaskan."
}
```

---

### 4.2 `POST /api/v1/coach/training-programs/{programId}/assign`

- **Deskripsi:** Menugaskan program latihan ke daftar atlet atau seluruh anggota kelas, disertai pengecekan status *Readiness* terkini.
- **Role:** `COACH`, `HEAD_COACH`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`
  - `Content-Type: application/json`

#### Request Payload:
```json
{
  "member_ids": [
    "f51b6e82-3511-4fa2-bfda-90d5bc8ea013",
    "a12c8e99-1204-4b11-9c22-33f1ab002e44"
  ],
  "start_date": "2026-12-14",
  "end_date": "2027-01-10",
  "auto_adapt_on_low_readiness": true
}
```

#### Response Payloads:

##### `200 OK` (Penugasan Berhasil):
```json
{
  "status": "success",
  "message": "Program berhasil ditugaskan kepada 2 atlet.",
  "data": {
    "program_id": "8a1c3f44-91a2-40d2-8e11-5a22bb901f10",
    "assignments": [
      {
        "assignment_id": "c33120af-771b-48aa-9f10-12a34b56c789",
        "member_id": "f51b6e82-3511-4fa2-bfda-90d5bc8ea013",
        "member_name": "Bima Arya Putra",
        "latest_readiness_tier": "RED",
        "adaptation_mode": "REHAB_OVERRIDE",
        "warning": "Skor readiness atlet 52% (<60%). Disarankan penyesuaian ke modul pemulihan."
      },
      {
        "assignment_id": "d44231bg-882c-49bb-8a21-23b45c67d890",
        "member_id": "a12c8e99-1204-4b11-9c22-33f1ab002e44",
        "member_name": "Raka Pratama",
        "latest_readiness_tier": "OPTIMAL",
        "adaptation_mode": "NORMAL",
        "warning": null
      }
    ]
  }
}
```

---

### 4.3 `GET /api/v1/member/training-programs/active`

- **Deskripsi:** Mengambil program pelatihan aktif, materi drill, dan progres sesi milik atlet yang sedang login di aplikasi `DAYS Member`.
- **Role:** `MEMBER`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`

#### Response Payloads:

##### `200 OK`:
```json
{
  "status": "success",
  "data": {
    "assignment_id": "d44231bg-882c-49bb-8a21-23b45c67d890",
    "program_title": "Persiapan Porprov Kyorugi - Siklus Kecepatan",
    "coach_name": "Sabeum Rendy",
    "adaptation_mode": "NORMAL",
    "progress": {
      "completed_sessions": 1,
      "total_sessions": 4,
      "completion_rate_pct": 25.0
    },
    "today_session": {
      "session_id": "550e8400-e29b-41d4-a716-446655440000",
      "session_title": "Speed Footwork & Double Kick Reaction",
      "target_duration_min": 75,
      "target_rpe": 7,
      "drills": [
        {
          "drill_name": "Double Dollyo Chagi Target Pad",
          "category": "TECHNIQUE",
          "sets": 4,
          "reps_or_duration": "12 reps/kaki",
          "rest_seconds": 60,
          "signed_media_url": "https://cdn.dojang.warsootech.com/drills/double-dollyo.mp4?token=signed123"
        }
      ]
    }
  }
}
```

##### `401 Unauthorized`:
```json
{
  "status": "error",
  "code": "UNAUTHORIZED",
  "message": "Sesi autentikasi telah berakhir. Silakan login kembali."
}
```

---

### 4.4 `POST /api/v1/member/training-programs/{assignmentId}/complete-session`

- **Deskripsi:** Atlet menandai sesi latihan selesai dan otomatis mencatat `Session-RPE` serta beban latihan (*Training Load* dalam *Arbitrary Units / AU*).
- **Role:** `MEMBER`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`
  - `Content-Type: application/json`

#### Request Payload:
```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "actual_duration_min": 75,
  "actual_rpe": 7,
  "athlete_feedback": "Tendangan kaki kiri sudah lebih stabil di set ke-4."
}
```

#### Response Payloads:

##### `201 Created`:
```json
{
  "status": "success",
  "message": "Sesi latihan selesai dicatat. Training Load berhasil disinkronkan ke pelatih.",
  "data": {
    "completion_id": "7b194f4a-91d4-4e3a-9654-82a9db41b9c1",
    "calculated_load_au": 525,
    "synced_to_readiness_log": true
  }
}
```

##### `500 Internal Server Error`:
```json
{
  "status": "error",
  "code": "INTERNAL_SERVER_ERROR",
  "message": "Gagal menyimpan log penyelesaian sesi latihan."
}
```

---

### 4.5 `GET /api/v1/dojang/training-templates`

- **Deskripsi:** Mengambil daftar *Master Template Program* milik dojang (untuk dikelola di `DAYS Admin` dan dikloning pelatih di `DAYS Coach`).
- **Role:** `DOJANG_ADMIN`, `HEAD_COACH`, `COACH`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`
- **Query Params:** `?discipline=KYORUGI&is_master_template=true`

#### Response Payload (`200 OK`):
```json
{
  "status": "success",
  "data": {
    "templates": [
      {
        "program_id": "11223344-5566-7788-99aa-bbccddeeff00",
        "title": "Standar Kurikulum Sabuk Kuning (Geup 8)",
        "discipline": "POOMSAE",
        "level": "BASIC",
        "class_category": "Pemula & Anak",
        "duration_weeks": 8,
        "updated_at": "2026-12-01T09:00:00Z"
      }
    ]
  }
}
```

---

### 4.6 `POST /api/v1/coach/athletes/{memberId}/physical-assessments`

- **Deskripsi:** Pelatih mencatat hasil tes parameter fisik & biomotor berkala (VO2Max, FSKT, Power, Agility, Fleksibilitas, Body Fat %, RHR) dan sistem menghitung skor turunan (`calculated_vo2max`, `fskt_decrement_pct`, `acwr_ratio_snapshot`).
- **Role:** `COACH`, `HEAD_COACH`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`
  - `Content-Type: application/json`

#### Request Payload:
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
  "coach_notes": "VO2Max meningkat signifikan; siap masuk fase PCP."
}
```

#### Response Payloads:

##### `201 Created`:
```json
{
  "status": "success",
  "message": "Asesmen parameter fisik atlet berhasil disimpan.",
  "data": {
    "assessment_id": "9f2301aa-44bc-41e2-9911-ab12cd34ef56",
    "calculated_vo2max": 52.1,
    "fskt_decrement_pct": 7.8,
    "acwr_ratio_snapshot": 1.18,
    "acwr_zone": "OPTIMAL",
    "benchmark_status": {
      "vo2max": "MEETS_PRESTASI_MIN",
      "fskt_10s": "ABOVE_TARGET",
      "body_fat": "IN_RANGE"
    }
  }
}
```

##### `400 Bad Request`:
```json
{
  "status": "error",
  "code": "VALIDATION_ERROR",
  "message": "Untuk metode BLEEP_TEST, bleep_level dan bleep_shuttle wajib diisi dengan nilai positif."
}
```

---

### 4.7 `GET /api/v1/member/physical-assessments/progress`

- **Deskripsi:** Mengambil perbandingan hasil tes fisik awal (*baseline*) vs terbaru serta status beban kronis (`ACWR`) milik atlet yang sedang login di `DAYS Member`.
- **Role:** `MEMBER`
- **Headers:**
  - `Authorization: Bearer <jwt_access_token>`

#### Response Payload (`200 OK`):
```json
{
  "status": "success",
  "data": {
    "latest_phase": "MID_TEST_SPP",
    "acwr": {
      "acute_load_7d_au": 2840,
      "chronic_load_28d_avg_au": 2406,
      "ratio": 1.18,
      "zone": "OPTIMAL"
    },
    "metrics": {
      "vo2max": { "baseline": 48.9, "current": 52.1, "unit": "ml/kg/min", "delta": "+3.2" },
      "fskt_10s": { "baseline": 20, "current": 23, "unit": "kicks", "delta": "+3" },
      "vertical_jump": { "baseline": 53.0, "current": 56.5, "unit": "cm", "delta": "+3.5" },
      "agility_t_test": { "baseline": 9.9, "current": 9.45, "unit": "sec", "delta": "-0.45" },
      "body_fat": { "baseline": 11.8, "current": 10.4, "unit": "%", "delta": "-1.4" }
    }
  }
}
```

---

## 5. Edge Cases & Failure Modes

1. **Konflik Penugasan Program Berjalan (*Overlapping Active Programs*):**
   Jika atlet sudah memiliki program aktif pada disiplin yang sama di rentang tanggal bertabrakan, API `assign` menolak duplikasi tanpa konfirmasi atau mengizinkan pelatih mengganti status program lama menjadi `PAUSED` secara eksplisit.
2. **Atlet Menjalankan Latihan di GOR dengan Sinyal Lemah (*Offline-First PWA*):**
   Daftar teks drill, repetisi, dan instruksi sesi aktif di-*cache* di IndexedDB / Workbox Service Worker pada aplikasi `DAYS Coach` dan `DAYS Member`. Apabila atlet menekan *"Tandai Sesi Selesai"* saat offline, log masuk ke antrean sinkronisasi lokal dan dikirim otomatis saat perangkat kembali daring.
3. **Pelatih Pengganti (*Substitute Coach* sesuai [FR-07](FR-07-coach-and-freelance-management.md)):**
   Pelatih lepas dengan hak akses `RESTRICTED` hanya dapat membaca program milik kelas pada sesi tanggal yang ditugaskan kepadanya (*read-only execution guide*), dan tidak dapat mengubah atau menghapus *Master Template* dojang.
4. **Readiness Drop Mendadak Sebelum Sesi (*Safety Guard*):**
   Jika atlet berstatus `RED` (< 60% atau ada cedera aktif), tombol *start* pada drill intensitas tinggi di `DAYS Member` menampilkan banner peringatan keselamatan agar atlet menunggu penyesuaian atau konfirmasi dari pelatih.
5. **Rate Limiting Upload Media Video Drill:**
   Untuk menjaga biaya penyimpanan dan *bandwidth* S3/CDN, unggahan video demonstrasi drill dibatasi maksimal `50 MB` per file (format MP4/WebM terkompresi) dengan *rate limit* `20 request/menit` per akun pelatih.
6. **ACWR Load Spike (> 1.5) & Data Histori < 28 Hari:**
   Untuk atlet baru yang histori `Session-RPE`-nya belum mencapai 28 hari, status `acwr_zone` ditandai `CALIBRATING` agar tidak menghasilkan rasio semu. Jika data penuh 28 hari tersedia dan `acwr_ratio > 1.5`, sistem memblokir penugasan program baru berkategori intensitas tinggi (`target_rpe >= 8`) tanpa *override* eksplisit dari Head Coach.
7. **Konsistensi Kalkulasi VO2Max Lintas Cabang:**
   Aplikasi klien hanya mengirimkan `bleep_level` dan `bleep_shuttle` (atau skor Yo-Yo IR1); konversi ke `calculated_vo2max` dilakukan sepenuhnya di *backend* agar tidak terjadi perbedaan pembulatan atau rumus antar pelatih.

---

## 6. Security & Data Privacy Review

1. **Multi-Tenant Isolation (`dojang_id` RLS):** Seluruh program, template, dan log latihan diisolasi per `dojang_id` menggunakan PostgreSQL Row-Level Security sehingga materi program eksklusif sebuah klub tidak dapat diakses oleh dojang kompetitor.
2. **Signed Media URLs:** Video atau gambar demonstrasi teknik tidak dibuka sebagai URL publik permanen; aplikasi `DAYS Member` mengakses media menggunakan *Pre-Signed URL* dengan masa berlaku 1 jam untuk mencegah distribusi ilegal aset kurikulum dojang.
3. **Audit Trail Modifikasi Medis/Rehab:** Perubahan mode program dari `NORMAL` ke `REHAB_OVERRIDE` atau pencabutan status *medical clearance* mencatat `coach_id` dan `timestamp` secara permanen untuk akuntabilitas keselamatan atlet.
4. **Role Boundary Enforcement:** Endpoint pembuatan dan modifikasi program (`/api/v1/coach/training-programs*`) menolak token dengan peran `MEMBER` atau `PARENT` (`HTTP 403 Forbidden`).

---

## Navigasi Modul & Fitur

[← FR-08: Payment Gateway & Commerce](FR-08-payment-gateway-and-commerce-engine.md) | [Ikhtisar Sistem](../00-overview.md) | [Silabus Atlet Prestasi](../04-prestasi-training-syllabus.md) | [Roadmap Produk →](../03-roadmap.md)
