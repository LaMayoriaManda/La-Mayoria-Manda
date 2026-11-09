const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = 30;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', m => console.log('page:', m.text()));
  p.on('pageerror', e => console.log('PAGE ERROR:', e.message));
  await p.goto('file://' + path.resolve(process.env.PAGE || 'index.html'));
  await p.evaluate(() => window.ready);
  const grab = t => p.evaluate(t => { (window.drawOut || draw)(t); return document.getElementById('c').toDataURL('image/jpeg', .92); }, t)
    .then(d => Buffer.from(d.split(',')[1], 'base64'));
  const mode = process.argv[2];
  if (mode === 'stills') {
    for (const t of process.argv.slice(3).map(Number)) fs.writeFileSync(`stills/t_${t.toFixed(2)}.jpg`, await grab(t));
  } else {
    const scenes = await p.evaluate(() => (typeof SCN_OUT !== 'undefined' ? SCN_OUT : SCN).map(s => [s.a, s.b]));
    const only = process.argv.slice(3).map(Number);
    for (let i = 0; i < scenes.length; i++) {
      if (only.length && !only.includes(i)) continue;
      const [a, e] = scenes[i], f0 = Math.round(a * FPS), f1 = Math.round(e * FPS);
      const tmp = `${process.env.OUT || 'out'}/s${String(i).padStart(2, '0')}.tmp.mp4`, fin = tmp.replace('.tmp', '');
      const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
      const t0 = Date.now();
      for (let f = f0; f < f1; f++) { const buf = await grab(f / FPS); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end();
      const code = await new Promise(r => ff.on('close', r));
      if (code === 0) fs.renameSync(tmp, fin); else console.log('ffmpeg failed', i);
      console.log(`scene ${i}: ${f1 - f0} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    }
  }
  await b.close();
})();
