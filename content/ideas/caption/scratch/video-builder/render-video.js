const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { createCanvas, loadImage } = require("@napi-rs/canvas");
const ffmpegPath = require("ffmpeg-static");

const W = 1080;
const H = 1920;
const FPS = 30;

const ROOT_DIR = path.resolve(__dirname, "..", "..");
const ASSETS_DIR = path.join(ROOT_DIR, "assets");
const TIMELINE_PATH = path.join(__dirname, "audio", "timeline.json");
const OUTPUT_VIDEO = path.join(ASSETS_DIR, "days-ui-refresh-45s.mp4");

function clamp(v, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(x) {
  const t = clamp(x);
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBack(x) {
  const t = clamp(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function easeInOutCubic(x) {
  const t = clamp(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function drawRoundedImage(ctx, img, dx, dy, dw, dh, radius, sx = 0, sy = 0, sw = img.width, sh = img.height) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(dx, dy, dw, dh, radius);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

function drawGlowCard(ctx, x, y, w, h, radius, glowColor = "rgba(34, 211, 238, 0.35)", borderColor = "rgba(34, 211, 238, 0.7)") {
  ctx.save();
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 32;
  ctx.fillStyle = "rgba(9, 13, 16, 0.9)";
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
  ctx.restore();
}

function drawBadge(ctx, text, cx, cy, bgColor, textColor, fontSize = 28, alpha = 1, iconType = null) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `bold ${fontSize}px "Segoe UI", Arial, sans-serif`;
  const metrics = ctx.measureText(text);
  const padX = 28;
  const iconSpace = iconType ? 34 : 0;
  const bw = metrics.width + padX * 2 + iconSpace;
  const bh = fontSize + 24;
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, bh / 2);
  ctx.fill();

  if (iconType) {
    const ix = cx - bw / 2 + padX + 10;
    const iy = cy;
    ctx.strokeStyle = textColor;
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    if (iconType === "cross") {
      ctx.moveTo(ix - 7, iy - 7);
      ctx.lineTo(ix + 7, iy + 7);
      ctx.moveTo(ix + 7, iy - 7);
      ctx.lineTo(ix - 7, iy + 7);
    } else if (iconType === "check") {
      ctx.moveTo(ix - 8, iy);
      ctx.lineTo(ix - 2, iy + 7);
      ctx.lineTo(ix + 9, iy - 6);
    }
    ctx.stroke();
  }

  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx + iconSpace / 2, cy + 1);
  ctx.restore();
}

function drawBackground(ctx, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#050A0F");
  grad.addColorStop(0.5, "#0A1826");
  grad.addColorStop(1, "#05090D");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Ambient cyan & gold radial glow
  const glow1 = ctx.createRadialGradient(
    W * (0.5 + 0.12 * Math.sin(t * 0.6)),
    H * 0.35,
    40,
    W * 0.5,
    H * 0.35,
    620
  );
  glow1.addColorStop(0, "rgba(34, 211, 238, 0.16)");
  glow1.addColorStop(1, "rgba(34, 211, 238, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  // Subtle animated grid
  ctx.save();
  ctx.strokeStyle = "rgba(34, 211, 238, 0.045)";
  ctx.lineWidth = 1;
  const step = 90;
  const offset = (t * 20) % step;
  for (let x = 0; x <= W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = offset; y <= H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHeader(ctx, logoImg, t, totalDuration) {
  // Subtle top progress bar
  const progress = clamp(t / totalDuration);
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.fillRect(72, 64, W - 144, 6);
  const barGrad = ctx.createLinearGradient(72, 0, W - 72, 0);
  barGrad.addColorStop(0, "#22D3EE");
  barGrad.addColorStop(1, "#FACC15");
  ctx.fillStyle = barGrad;
  ctx.fillRect(72, 64, (W - 144) * progress, 6);

  // Brand pill
  ctx.save();
  ctx.drawImage(logoImg, 72, 92, 62, 62);
  ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("DAYS", 148, 124);

  ctx.font = '600 22px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = "#94A3B8";
  ctx.fillText("Dojang Application System", 248, 125);
  ctx.restore();

  drawBadge(ctx, "UI REFRESH", W - 170, 124, "rgba(34, 211, 238, 0.16)", "#22D3EE", 22, 1);
}

function drawKineticCaption(ctx, activeCap, t) {
  if (!activeCap) return;
  const localT = t - activeCap.start;
  const pop = easeOutBack(clamp(localT / 0.14));
  const scale = lerp(0.88, 1.0, pop);
  const alpha = clamp(localT / 0.08);

  const text = activeCap.text;
  const hl = activeCap.highlight || "";
  const centerY = 1430; // Safe zone: ~490px from bottom (25.5%), away from IG/TikTok buttons

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(W / 2, centerY);
  ctx.scale(scale, scale);

  ctx.font = '900 46px "Segoe UI", Arial, sans-serif';
  const totalW = ctx.measureText(text).width;
  const pillW = Math.min(W - 120, totalW + 72);
  const pillH = 92;

  // Pill background with cyan rim
  ctx.fillStyle = "rgba(6, 12, 18, 0.88)";
  ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
  ctx.shadowBlur = 24;
  ctx.beginPath();
  ctx.roundRect(-pillW / 2, -pillH / 2, pillW, pillH, 22);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
  ctx.stroke();

  // Render text with highlighted segment
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const idx = hl ? text.indexOf(hl) : -1;
  let curX = -totalW / 2;

  if (idx >= 0) {
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + hl.length);
    const after = text.slice(idx + hl.length);

    if (before) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(before, curX, 2);
      curX += ctx.measureText(before).width;
    }
    ctx.fillStyle = "#FACC15";
    ctx.fillText(match, curX, 2);
    curX += ctx.measureText(match).width;
    if (after) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(after, curX, 2);
    }
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(text, 0, 2);
  }

  ctx.restore();
}

function drawCursor(ctx, x, y, clicking = false) {
  ctx.save();
  if (clicking) {
    ctx.strokeStyle = "rgba(34, 211, 238, 0.8)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 28, y + 18);
  ctx.lineTo(x + 14, y + 21);
  ctx.lineTo(x + 19, y + 36);
  ctx.lineTo(x + 11, y + 39);
  ctx.lineTo(x + 6, y + 24);
  ctx.lineTo(x - 4, y + 31);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

async function main() {
  const meta = JSON.parse(fs.readFileSync(TIMELINE_PATH, "utf8"));
  const totalDuration = meta.totalDuration;
  const timeline = meta.timeline;
  const totalFrames = Math.ceil(totalDuration * FPS);

  const [logoImg, s1Img, s2Img, s3Img, s4Img, s5Img] = await Promise.all([
    loadImage(path.join(ASSETS_DIR, "days-logo-circle.png")),
    loadImage(path.join(ASSETS_DIR, "slide-01-cover.jpg")),
    loadImage(path.join(ASSETS_DIR, "slide-02-problem.jpg")),
    loadImage(path.join(ASSETS_DIR, "slide-03-solution.jpg")),
    loadImage(path.join(ASSETS_DIR, "slide-04-guidebook.jpg")),
    loadImage(path.join(ASSETS_DIR, "slide-05-cta.jpg"))
  ]);

  // Flatten captions
  const allCaptions = [];
  for (const seg of timeline) {
    for (const c of seg.captions) {
      allCaptions.push(c);
    }
  }

  // Scene time boundaries derived directly from measured audio segments
  const segMap = Object.fromEntries(timeline.map((s) => [s.id, s]));
  const tS2 = segMap.s2.start - 0.2;
  const tS3a = segMap.s3a.start - 0.2;
  const tS3b = segMap.s3b.start - 0.15;
  const tS3c = segMap.s3c.start - 0.15;
  const tS4 = segMap.s4.start - 0.2;
  const tS5 = segMap.s5.start - 0.2;

  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");

  const ffArgs = [
    "-y",
    "-f", "rawvideo",
    "-vcodec", "rawvideo",
    "-pix_fmt", "rgba",
    "-s", `${W}x${H}`,
    "-r", String(FPS),
    "-i", "-",
    "-i", meta.masterAudioPath,
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "19",
    "-pix_fmt", "yuv420p",
    "-c:a", "aac",
    "-ar", "44100",
    "-ac", "2",
    "-b:a", "192k",
    "-shortest",
    "-movflags", "+faststart",
    OUTPUT_VIDEO
  ];

  const ff = spawn(ffmpegPath, ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
  let ffError = null;
  ff.on("error", (e) => { ffError = e; });

  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    drawBackground(ctx, t);
    drawHeader(ctx, logoImg, t, totalDuration);

    // Determine active scene
    if (t < tS2) {
      // SCENE 1: Hook Reveal
      const p = easeOutCubic(t / tS2);
      const scale = lerp(1.12, 1.0, p);
      const cardW = 920;
      const cardH = 920;
      const cardX = (W - cardW) / 2;
      const cardY = lerp(340, 280, p);

      // Headline Hook in Top Safe Area
      ctx.save();
      ctx.globalAlpha = clamp(t / 0.25);
      ctx.font = '900 64px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("WAJAH BARU", W / 2, 225);
      ctx.fillStyle = "#22D3EE";
      ctx.font = '900 72px "Segoe UI", Arial, sans-serif';
      ctx.fillText("DAYS APP", W / 2, 300);
      ctx.restore();

      const frameY = 365;
      const frameSize = 900;
      const frameX = (W - frameSize) / 2;
      drawGlowCard(ctx, frameX, frameY, frameSize, frameSize, 36);
      const crop = s1Img.width / scale;
      const off = (s1Img.width - crop) / 2;
      drawRoundedImage(ctx, s1Img, frameX + 8, frameY + 8, frameSize - 16, frameSize - 16, 30, off, off, crop, crop);

      drawBadge(ctx, "SEGAR • RAPI • MUDAH DIPAKAI", W / 2, 1315, "rgba(250, 204, 21, 0.18)", "#FACC15", 26, clamp((t - 0.5) / 0.3));
    } else if (t < tS3a) {
      // SCENE 2: Pain Point
      const dur = tS3a - tS2;
      const lt = t - tS2;
      const p = clamp(lt / dur);
      const shakeX = Math.sin(lt * 16) * Math.max(0, 1 - lt / 1.2) * 8;

      ctx.save();
      ctx.font = '800 52px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#F87171";
      ctx.fillText("MASIH TERJEBAK CARA LAMA?", W / 2, 250);
      ctx.restore();

      const frameSize = 860;
      const frameX = (W - frameSize) / 2 + shakeX;
      const frameY = 310;
      drawGlowCard(ctx, frameX, frameY, frameSize, frameSize, 36, "rgba(248, 113, 113, 0.3)", "rgba(248, 113, 113, 0.7)");
      const zoom = lerp(1.0, 1.08, p);
      const cw = s2Img.width / zoom;
      const off = (s2Img.width - cw) / 2;
      drawRoundedImage(ctx, s2Img, frameX + 8, frameY + 8, frameSize - 16, frameSize - 16, 30, off, off, cw, cw);

      // Animated pain badges
      const pains = [
        { delay: 0.4, text: "Bingung Cari Menu Saat Latihan", y: 1220 },
        { delay: 1.8, text: "Kwitansi SPP & Absen Manual", y: 1290 }
      ];
      for (const item of pains) {
        const a = clamp((lt - item.delay) / 0.25);
        if (a > 0) drawBadge(ctx, item.text, W / 2, item.y, "rgba(239, 68, 68, 0.22)", "#FCA5A5", 26, a, "cross");
      }
    } else if (t < tS4) {
      // SCENE 3: Kinetic UI Showcase (3 zoomed feature regions from slide-03-solution.jpg)
      const lt = t - tS3a;
      let activeTitle = "1. DATABASE ATLET & SABUK";
      let targetCrop = { sx: 65, sy: 220, sw: 450, sh: 450 };
      let cursorPos = { x: 380, y: 690 };
      let subProgress = 0;

      if (t >= tS3b && t < tS3c) {
        activeTitle = "2. TAGIH SPP 1-KLIK + QRIS";
        const p = easeInOutCubic((t - tS3b) / 0.55);
        // Smooth pan from top-left to right-top (QRIS) & bottom-left (WhatsApp)
        targetCrop = {
          sx: lerp(65, 360, p),
          sy: lerp(220, 240, p),
          sw: 560,
          sh: 560
        };
        cursorPos = { x: lerp(380, 700, p), y: lerp(690, 740, p) };
        subProgress = t - tS3b;
      } else if (t >= tS3c) {
        activeTitle = "3. DATA UKT & LAPORAN OTOMATIS";
        const p = easeInOutCubic((t - tS3c) / 0.55);
        targetCrop = {
          sx: lerp(360, 495, p),
          sy: lerp(240, 480, p),
          sw: 470,
          sh: 470
        };
        cursorPos = { x: lerp(700, 620, p), y: lerp(740, 810, p) };
        subProgress = t - tS3c;
      } else {
        const p = easeOutCubic(lt / 0.6);
        targetCrop = {
          sx: lerp(150, 70, p),
          sy: lerp(150, 220, p),
          sw: lerp(720, 460, p),
          sh: lerp(720, 460, p)
        };
        subProgress = lt;
      }

      ctx.save();
      ctx.font = '800 44px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#22D3EE";
      ctx.fillText("FITUR UTAMA • WAJAH BARU", W / 2, 230);
      ctx.restore();

      drawBadge(ctx, activeTitle, W / 2, 305, "rgba(34, 211, 238, 0.2)", "#FFFFFF", 30, 1);

      const frameSize = 860;
      const frameX = (W - frameSize) / 2;
      const frameY = 375;
      drawGlowCard(ctx, frameX, frameY, frameSize, frameSize, 36);
      drawRoundedImage(
        ctx,
        s3Img,
        frameX + 8,
        frameY + 8,
        frameSize - 16,
        frameSize - 16,
        30,
        targetCrop.sx,
        targetCrop.sy,
        targetCrop.sw,
        targetCrop.sh
      );

      // Animated clicking cursor
      const isClicking = (subProgress > 0.6 && subProgress < 0.9);
      drawCursor(ctx, cursorPos.x, cursorPos.y, isClicking);

      drawBadge(ctx, "TAMPILAN BERSIH & TERSTRUKTUR", W / 2, 1295, "rgba(16, 185, 129, 0.2)", "#6EE7B7", 25, 1);
    } else if (t < tS5) {
      // SCENE 4: Transformasi & Kemudahan Adopsi
      const lt = t - tS4;
      const p = clamp(lt / (tS5 - tS4));

      ctx.save();
      ctx.font = '800 50px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("NYAMAN DIPAKAI", W / 2, 235);
      ctx.fillStyle = "#FACC15";
      ctx.fillText("DI SEMUA PERANGKAT", W / 2, 298);
      ctx.restore();

      const frameSize = 820;
      const frameX = (W - frameSize) / 2;
      const frameY = 345;
      drawGlowCard(ctx, frameX, frameY, frameSize, frameSize, 36, "rgba(250, 204, 21, 0.28)", "rgba(250, 204, 21, 0.65)");
      const zoom = lerp(1.0, 1.07, p);
      const cw = s4Img.width / zoom;
      const off = (s4Img.width - cw) / 2;
      drawRoundedImage(ctx, s4Img, frameX + 8, frameY + 8, frameSize - 16, frameSize - 16, 30, off, off, cw, cw);

      const checks = [
        { delay: 0.2, text: "Menu Penting Langsung Terlihat", y: 1215 },
        { delay: 1.5, text: "Mudah Dipelajari Admin Baru", y: 1285 }
      ];
      for (const ch of checks) {
        const a = clamp((lt - ch.delay) / 0.25);
        if (a > 0) drawBadge(ctx, ch.text, W / 2, ch.y, "rgba(16, 185, 129, 0.2)", "#6EE7B7", 26, a, "check");
      }
    } else {
      // SCENE 5: End-Card CTA
      const lt = t - tS5;
      const p = easeOutBack(clamp(lt / 0.45));
      const pulse = 1 + 0.03 * Math.sin(lt * 6);

      ctx.save();
      ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText("SIAP COBA", W / 2, 230);
      ctx.fillStyle = "#22D3EE";
      ctx.fillText("TAMPILAN BARU DAYS?", W / 2, 295);
      ctx.restore();

      const frameSize = 780;
      const frameX = (W - frameSize) / 2;
      const frameY = 335;
      drawGlowCard(ctx, frameX, frameY, frameSize, frameSize, 36);
      const crop = lerp(s5Img.width * 0.94, s5Img.width, p);
      const off = (s5Img.width - crop) / 2;
      drawRoundedImage(ctx, s5Img, frameX + 8, frameY + 8, frameSize - 16, frameSize - 16, 30, off, off, crop, crop);

      // Pulsing CTA button & WA Card
      ctx.save();
      ctx.translate(W / 2, 1200);
      ctx.scale(pulse, pulse);
      drawBadge(ctx, 'KETIK "MAU DEMO" SEKARANG', 0, 0, "#F59E0B", "#090D10", 30, 1);
      ctx.restore();

      drawBadge(ctx, "WhatsApp Resmi: 08159164543", W / 2, 1290, "rgba(34, 197, 94, 0.22)", "#86EFAC", 28, 1);
    }

    // Active kinetic caption in safe zone
    const activeCap = allCaptions.find((c) => t >= c.start && t <= c.end);
    drawKineticCaption(ctx, activeCap, t);

    // Write raw RGBA buffer to ffmpeg stdin with backpressure handling
    const rawBuf = canvas.data();
    if (!ff.stdin.write(rawBuf)) {
      await new Promise((resolve) => ff.stdin.once("drain", resolve));
    }
  }

  ff.stdin.end();
  await new Promise((resolve, reject) => {
    ff.on("close", (code) => {
      if (ffError) return reject(ffError);
      if (code !== 0) return reject(new Error(`ffmpeg exited with code ${code}`));
      resolve();
    });
  });

  console.log("SUCCESS: Video rendered to", OUTPUT_VIDEO);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
