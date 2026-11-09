// motor/render.js — se ejecuta DESDE la carpeta del capítulo (cap6, en2…)
//   node ../motor/render.js dump                 → story.json (guion y tiempos para las herramientas de voz/audio)
//   node ../motor/render.js stills 1.0 5.0 …     → stills/t_*.jpg (tiempos de SALIDA, ya con la voz)
//   node ../motor/render.js story 1.0 5.0 …      → stills/s_*.jpg (tiempos de HISTORIA, sin voz)
//   node ../motor/render.js v i n                → out/part_i.mp4 (trozo i de n; lanzar n procesos en paralelo)
//   node ../motor/render.js thumb                → out/miniatura.jpg
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = 30;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', m => console.log('page:', m.text()));
  p.on('pageerror', e => { console.log('PAGE ERROR:', e.message); process.exitCode = 1; });
  await p.goto('file://' + path.resolve('index.html'));
  await p.evaluate(() => window.ready);
  const jpg = d => Buffer.from(d.split(',')[1], 'base64');
  const grab = (fn, t) => p.evaluate(([fn, t]) => { window[fn](t); return document.getElementById('c').toDataURL('image/jpeg', .92); }, [fn, t]).then(jpg);
  const [mode, ...args] = process.argv.slice(2);
  for (const d of ['stills', 'out']) fs.mkdirSync(d, { recursive: true });
  if (mode === 'dump') fs.writeFileSync('story.json', JSON.stringify(await p.evaluate(() => window.STORY()), null, 1));
  else if (mode === 'stills') for (const t of args.map(Number)) fs.writeFileSync(`stills/t_${t.toFixed(2).padStart(5, '0')}.jpg`, await grab('drawOut', t));
  else if (mode === 'story') for (const t of args.map(Number)) fs.writeFileSync(`stills/s_${t.toFixed(2).padStart(5, '0')}.jpg`, await grab('draw', t));
  else if (mode === 'thumb') fs.writeFileSync('out/miniatura.jpg', jpg(await p.evaluate(() => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; drawThumb(); return document.getElementById('c').toDataURL('image/jpeg', .95); })));
  else if (mode === 'v') {
    const [i, n] = args.map(Number), total = Math.round(await p.evaluate(() => window.OUT_DUR()) * FPS);
    const f0 = Math.floor(total * i / n), f1 = Math.floor(total * (i + 1) / n);
    const tmp = `out/part_${i}.tmp.mp4`, fin = `out/part_${i}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) { const buf = await grab('drawOut', f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end();
    const code = await new Promise(r => ff.on('close', r));
    if (code === 0) fs.renameSync(tmp, fin); else { console.log('ffmpeg failed', i); process.exitCode = 1; }
    console.log(`part ${i}: frames ${f0}–${f1} (${f1 - f0}) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  } else console.log('modo desconocido:', mode);
  await b.close();
})();
