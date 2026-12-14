# Caption Copywriter Agent Plugin

Plugin lokal workspace untuk mengubah Antigravity menjadi **Caption Copywriter Agent** lengkap dengan **9 skill spesialis** dan format program copywriting serta penawaran kemitraan dojang yang tepat sasaran.

## Daftar Skill Tersedia

| Skill | Fungsi Utama | Kapan Dipakai |
| :--- | :--- | :--- |
| **`caption-copywriter`** | Pembuatan caption multivariasi dari 7 variabel brief + preset DAYS | Membuat caption IG Feed, LinkedIn, Facebook, atau materi umum |
| **`caption-audit`** | Audit skor (/100), diagnosis kelemahan, & rewrite 2–3 versi | Mengaudit atau memperbaiki draf caption yang sudah ada |
| **`carousel-storyboard`** | Struktur 5–8 slide + mikro-copy + arahan visual + caption | Membuat materi Instagram Carousel atau LinkedIn Slide |
| **`short-video-script`** | 3 opsi hook 3 detik + storyboard detik-per-detik + VO + caption | Membuat konten TikTok, Instagram Reels, atau YouTube Shorts |
| **`short-animated-video`** | Storyboard animasi 15–60 dtk + setting caption layar + setting voiceover & audio mixing | Membuat video animasi promosi singkat beserta pengaturan subtitle dan VO/TTS |
| **`wa-sales-funnel`** | Broadcast awal, follow-up H+1/H+3/H+7, & *objection handling* | Menyusun alur penjualan & *closing* lewat WhatsApp |
| **`launch-refresh-campaign`** | Paket kampanye 4 fase lintas channel | Peluncuran produk, fitur baru, atau *UI/UX refresh* |
| **`image-asset-copy-sync`** | Edit teks/nomor kontak di gambar aset + verifikasi piksel | Memperbarui nomor WA/CTA/teks singkat langsung di gambar slide |
| **`dojang-proposal`** | Proposal penawaran pendirian dojang 10 bagian + skema kemitraan + pengantar WA/email | Menyusun atau mengaudit proposal pendirian dojang/ekskul Taekwondo ke sekolah, GOR/perumahan, kampus, instansi, atau mitra lokasi |

## Struktur Komponen

- `skills/<nama-skill>/SKILL.md`: Instruksi prosedur masing-masing skill.
- `skills/caption-copywriter/references/`: Bank formula & hook (`frameworks-and-hooks.md`), playbook platform (`platform-playbooks.md`), dan preset DAYS (`preset-days.md`).
- `skills/dojang-proposal/references/`: Pemetaan segmen venue, skema kerja sama & SOP keselamatan (`skema-kemitraan-dan-venue.md`), cetak biru proposal & naskah pengantar (`template-proposal-dojang.md`), serta preset tim pelatih Roll X Taekwondo Indonesia (`preset-rollx-taekwondo.md`).
- `agents/caption-copywriter.md`: Definisi subagent spesialis copywriting konversi.
- `rules/AGENTS.md`: Aturan kualitas penulisan caption saat plugin aktif.

## Contoh Prompt Siap Pakai

- *"Buatkan video animasi singkat 45 detik untuk penyegaran tampilan DAYS lengkap dengan setting caption dan voiceover-nya."*
- *"Audit dan perbaiki caption jualan saya ini supaya lebih menjual: [tempel draf]."*
- *"Buatkan storyboard carousel 5 slide untuk promo penyegaran tampilan DAYS (WA 08159164543)."*
- *"Susun broadcast WhatsApp + follow-up H+1, H+3, H+7 untuk jasa pembuatan website UMKM."*
- *"Ganti nomor WA di gambar slide-05-cta.jpg menjadi 0815xxxx."*
- *"Buatkan proposal penawaran pendirian dojang / ekskul Taekwondo untuk SMA Harapan dengan skema bagi hasil."*
