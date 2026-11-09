// Facebook cover for La Mayoría Manda: 1640x624 (shows 820x312 on desktop, ~640x360 crop on phones)
window.renderFbCoverES = () => {
  cv.width = 1640; cv.height = 624; ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0);
  rays(820, 300, 1640, 624, EN.bg1, EN.bg2, EN.ray, 1000);
  for (const [x, y, r] of [[420, 80, 18], [1530, 90, 20], [660, 70, 16], [1000, 560, 18], [300, 540, 16]]) spark(x, y, r);
  // letters top-left (the bottom-left corner is covered by the profile photo on desktop)
  bubble(100, 160, 46, K.blue, 'A'); bubble(200, 95, 46, K.pink, 'B'); bubble(300, 160, 46, '#ff9a1a', 'C');
  // the pawn on the right, voting
  pawnChar(1510, 600, 1.3, { pose: 'idle', arms: [[-66, -40], [60, -150]], face: 'happy', t: 1 });
  // title + promise, inside the phone-safe centre (x 265-1375)
  withT(820, 205, 1, () => { const tx = 'SERIE: TU CAMINO AL MILLÓN', w = tw(tx, 34) + 60; rr(-w / 2, -30, w, 60, 30); fillStroke('#fff', 6, K.ink); txt(tx, 0, 2, 34, K.ink); });
  txt('LA MAYORÍA MANDA', 820, 310, 90, '#fff', 'center', { stroke: 24, strokeColor: K.ink });
  const sub = 'LOS COMENTARIOS DECIDEN CADA JUGADA', w = tw(sub, 38) + 70;
  rr(820 - w / 2, 380, w, 76, 38); fillStroke(K.gold, 7, K.ink); txt(sub, 820, 419, 38, K.ink);
  return cv.toDataURL('image/png');
};
