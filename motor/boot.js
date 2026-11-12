// ===== motor/boot.js — arranque: tiempos por defecto (transiciones 1.8x) hasta que la voz re-sincronice todo =====
(function () { const tr = DIVES.flatMap(d => [[d.a, d.b], [d.c, d.d]]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]); let o = 0, s = 0; WARP_S = [0]; WARP_O = [0]; for (const [a, b] of tr) { o += a - s; WARP_S.push(a); WARP_O.push(o); o += (b - a) * 1.8; WARP_S.push(b); WARP_O.push(o); s = b; } WARP_S.push(END); WARP_O.push(o + END - s); })();
// datos que leen las herramientas (alinear voz, sincronizar, audio)
window.STORY = () => ({ lang: EP.lang, id: EP.id, end: END, dives: DIVES.map(d => [d.a, d.b, d.c, d.d]), opt: OPT_T, style: EP.voiceStyle,
  hops: HOPS.map(h => h[0]), deltas: DELTAS.map(d => [d[0], d[2] === K.green ? 1 : 0]), sfx: typeof SFX !== 'undefined' ? SFX : [], endT: EP.end, dips: EP.musicDips || [], tf: EP.tf || null, gf: EP.gf || null,
  blocks: BLOCKS.map(b => ({ a: b.c[0][0], e: b.e, c: b.c.map(c => ({ t: c[0], text: c[1], say: c[2] || c[1] })) })) });
window.OUT_DUR = () => toOut(END);
window.ready = (async () => { for (const w of ['900', '800', '700']) await document.fonts.load(`${w} 40px Inter`); BG.world = buildWorldBG(EP.seed || 53); buildScenes(); return true; })();
