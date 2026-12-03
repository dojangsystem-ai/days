const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { MsEdgeTTS, ProsodyOptions, OUTPUT_FORMAT } = require("msedge-tts");
const ffmpegPath = require("ffmpeg-static");

const outDir = path.join(__dirname, "audio");
fs.mkdirSync(outDir, { recursive: true });

const segments = [
  {
    id: "s1",
    scene: 1,
    gapBefore: 0.25,
    text: "Tampilan baru Deis hadir, kelola dojang makin ringan!",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.48, text: "TAMPILAN BARU DAYS HADIR", highlight: "DAYS" },
      { ratioStart: 0.48, ratioEnd: 1.0, text: "KELOLA DOJANG MAKIN RINGAN", highlight: "RINGAN" }
    ]
  },
  {
    id: "s2",
    scene: 2,
    gapBefore: 0.45,
    text: "Masih pusing cari menu di tengah jadwal latihan padat, atau capek rekap S P P dan absensi manual setiap minggu?",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.48, text: "MASIH PUSING CARI MENU?", highlight: "PUSING" },
      { ratioStart: 0.48, ratioEnd: 1.0, text: "REKAP SPP & ABSEN MANUAL?", highlight: "MANUAL" }
    ]
  },
  {
    id: "s3a",
    scene: 3,
    sub: "db",
    gapBefore: 0.45,
    text: "Sekarang, wajah baru Deis dirancang lebih bersih dan jelas. Data atlet dan riwayat sabuk rapi di satu layar.",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.48, text: "WAJAH BARU LEBIH BERSIH", highlight: "BERSIH" },
      { ratioStart: 0.48, ratioEnd: 1.0, text: "DATA ATLET RAPI 1 LAYAR", highlight: "1 LAYAR" }
    ]
  },
  {
    id: "s3b",
    scene: 3,
    sub: "spp",
    gapBefore: 0.35,
    text: "Tagih S P P cukup satu klik, lewat WhatsApp dan Kris.",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.52, text: "TAGIH SPP 1 KLIK", highlight: "1 KLIK" },
      { ratioStart: 0.52, ratioEnd: 1.0, text: "LEWAT WHATSAPP & QRIS", highlight: "WHATSAPP & QRIS" }
    ]
  },
  {
    id: "s3c",
    scene: 3,
    sub: "ukt",
    gapBefore: 0.35,
    text: "Data U Ka Te sampai laporan keuangan langsung tersusun otomatis.",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.5, text: "DATA UKT & EVENT", highlight: "UKT" },
      { ratioStart: 0.5, ratioEnd: 1.0, text: "LAPORAN TERSUSUN OTOMATIS", highlight: "OTOMATIS" }
    ]
  },
  {
    id: "s4",
    scene: 4,
    gapBefore: 0.45,
    text: "Menu penting langsung terlihat, nyaman di H P maupun laptop, dan gampang dipelajari tim admin baru.",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.42, text: "MENU LANGSUNG TERLIHAT", highlight: "TERLIHAT" },
      { ratioStart: 0.42, ratioEnd: 0.72, text: "NYAMAN DI HP & LAPTOP", highlight: "HP & LAPTOP" },
      { ratioStart: 0.72, ratioEnd: 1.0, text: "MUDAH UNTUK ADMIN BARU", highlight: "ADMIN BARU" }
    ]
  },
  {
    id: "s5",
    scene: 5,
    gapBefore: 0.5,
    text: "Mau coba tampilan barunya? Ketik MAU DEMO, atau chat WhatsApp ke nol delapan satu lima, sembilan satu enam empat, lima empat tiga, sekarang!",
    chunks: [
      { ratioStart: 0.0, ratioEnd: 0.32, text: "MAU COBA TAMPILAN BARUNYA?", highlight: "COBA" },
      { ratioStart: 0.32, ratioEnd: 0.56, text: "KETIK MAU DEMO", highlight: "MAU DEMO" },
      { ratioStart: 0.56, ratioEnd: 1.0, text: "CHAT WA 08159164543", highlight: "08159164543" }
    ]
  }
];

function getAudioDurationSec(filePath) {
  try {
    execFileSync(ffmpegPath, ["-i", filePath], { stdio: ["ignore", "pipe", "pipe"] });
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString() : "";
    const m = stderr.match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
    if (m) {
      return parseInt(m[1], 10) * 3600 + parseInt(m[2], 10) * 60 + parseFloat(m[3]);
    }
  }
  return 3.0;
}

function writeWav(filePath, sampleRate, samplesFloat) {
  const numSamples = samplesFloat.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samplesFloat[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

function buildBgmAndSfx(totalDuration, timeline) {
  const sr = 44100;
  const n = Math.ceil(totalDuration * sr);
  const buf = new Float32Array(n);

  // Subtle modern tech chord progression (Am - F - C - G) @ 112 BPM
  const chords = [
    [220.0, 261.63, 329.63], // Am
    [174.61, 220.0, 261.63], // F
    [261.63, 329.63, 392.0], // C
    [196.0, 246.94, 293.66]  // G
  ];
  const beatDur = 60 / 112; // ~0.5357s

  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const beatIdx = Math.floor(t / beatDur);
    const barBeat = beatIdx % 4;
    const chordIdx = Math.floor(beatIdx / 4) % chords.length;
    const freqs = chords[chordIdx];

    // Warm pad
    let pad = 0;
    for (const f of freqs) {
      pad += Math.sin(2 * Math.PI * f * t) * 0.35;
      pad += Math.sin(2 * Math.PI * (f * 0.5) * t) * 0.15;
    }

    // Soft rhythmic pulse every beat
    const inBeat = (t % beatDur) / beatDur;
    const pulseEnv = Math.exp(-inBeat * 6.5);
    const bassFreq = freqs[0] * 0.5;
    const pulse = Math.sin(2 * Math.PI * bassFreq * t) * pulseEnv * (barBeat === 0 ? 0.55 : 0.32);

    // Master BGM envelope & ducking during speech
    let duck = 1.0;
    for (const seg of timeline) {
      if (t >= seg.start - 0.1 && t <= seg.end + 0.1) {
        duck = 0.42;
        break;
      }
    }
    const fadeIn = Math.min(1, t / 0.5);
    const fadeOut = Math.min(1, Math.max(0, (totalDuration - t) / 1.2));
    buf[i] = (pad * 0.055 + pulse * 0.065) * duck * fadeIn * fadeOut;
  }

  // Add subtle UI click/chime SFX at key scene transitions
  const addChime = (startTime, freq1, freq2, gain) => {
    const startSample = Math.floor(startTime * sr);
    const len = Math.floor(0.32 * sr);
    for (let k = 0; k < len; k++) {
      const idx = startSample + k;
      if (idx >= n) break;
      const dt = k / sr;
      const env = Math.exp(-dt * 14) * Math.min(1, dt / 0.008);
      const tone = Math.sin(2 * Math.PI * freq1 * dt) * 0.6 + Math.sin(2 * Math.PI * freq2 * dt) * 0.4;
      buf[idx] += tone * env * gain;
    }
  };

  for (const seg of timeline) {
    if (seg.id === "s1") addChime(0.05, 587.33, 880.0, 0.14);
    if (seg.id === "s3a" || seg.id === "s3b" || seg.id === "s3c") addChime(seg.start - 0.15, 783.99, 1046.5, 0.11);
    if (seg.id === "s5") addChime(seg.start - 0.15, 659.25, 987.77, 0.15);
  }

  const bgmPath = path.join(outDir, "bgm_sfx.wav");
  writeWav(bgmPath, sr, buf);
  return bgmPath;
}

async function synthesizeSegment(filePath, text, prosody) {
  if (fs.existsSync(filePath) && fs.statSync(filePath).size > 2000) {
    return;
  }
  for (let attempt = 1; attempt <= 5; attempt++) {
    const tts = new MsEdgeTTS({ enableLogger: false });
    try {
      await tts.setMetadata("id-ID-ArdiNeural", OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      await new Promise((resolve, reject) => {
        const { audioStream } = tts.toStream(text, prosody);
        const ws = fs.createWriteStream(filePath);
        let settled = false;
        const fail = (err) => {
          if (settled) return;
          settled = true;
          ws.destroy();
          reject(err);
        };
        audioStream.on("error", fail);
        ws.on("error", fail);
        ws.on("finish", () => {
          if (!settled) {
            settled = true;
            resolve();
          }
        });
        audioStream.pipe(ws);
      });
      try { tts.close(); } catch {}
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 2000) {
        return;
      }
      throw new Error("Audio file too small");
    } catch (err) {
      try { tts.close(); } catch {}
      try { if (fs.existsSync(filePath)) fs.unlinkSync(filePath); } catch {}
      if (attempt === 5) throw err;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

async function main() {
  const prosody = new ProsodyOptions();
  prosody.rate = "+6%";

  let cursor = 0.0;
  const timeline = [];

  for (const seg of segments) {
    const filePath = path.join(outDir, `${seg.id}.mp3`);
    await synthesizeSegment(filePath, seg.text, prosody);
    await new Promise((r) => setTimeout(r, 700));
    const writtenPath = filePath;
    const rawDuration = getAudioDurationSec(writtenPath);

    cursor += seg.gapBefore;
    const start = Number(cursor.toFixed(3));
    const end = Number((cursor + rawDuration).toFixed(3));

    const captions = seg.chunks.map((c) => ({
      start: Number((start + c.ratioStart * rawDuration).toFixed(3)),
      end: Number((start + c.ratioEnd * rawDuration).toFixed(3)),
      text: c.text,
      highlight: c.highlight
    }));

    timeline.push({
      id: seg.id,
      scene: seg.scene,
      sub: seg.sub || null,
      file: writtenPath,
      start,
      end,
      duration: Number(rawDuration.toFixed(3)),
      text: seg.text,
      captions
    });

    cursor = end;
  }

  // Add breathing outro room so total video is right around 45s (or exact end + 2.2s, clamped min 42s)
  const totalDuration = Math.max(44.5, Number((cursor + 2.2).toFixed(2)));
  const bgmPath = buildBgmAndSfx(totalDuration, timeline);

  // Mix all VO clips + BGM into one clean master audio WAV using ffmpeg
  const inputs = ["-i", bgmPath];
  const filterParts = ["[0:a]volume=1.0[bgm]"];
  const mixLabels = ["[bgm]"];

  timeline.forEach((seg, idx) => {
    inputs.push("-i", seg.file);
    const delayMs = Math.round(seg.start * 1000);
    const lbl = `[vo${idx}]`;
    filterParts.push(`[${idx + 1}:a]adelay=${delayMs}|${delayMs},volume=1.35${lbl}`);
    mixLabels.push(lbl);
  });

  filterParts.push(
    `${mixLabels.join("")}amix=inputs=${mixLabels.length}:duration=first:dropout_transition=0:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=7[aout]`
  );

  const masterAudioPath = path.join(outDir, "master_audio.wav");
  execFileSync(
    ffmpegPath,
    [
      "-y",
      ...inputs,
      "-filter_complex",
      filterParts.join(";"),
      "-map",
      "[aout]",
      "-t",
      String(totalDuration),
      masterAudioPath
    ],
    { stdio: "inherit" }
  );

  const meta = {
    totalDuration,
    masterAudioPath,
    timeline
  };
  fs.writeFileSync(path.join(outDir, "timeline.json"), JSON.stringify(meta, null, 2));
  console.log("SUCCESS: Master audio & timeline generated! Total duration:", totalDuration, "s");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
