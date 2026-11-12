# La Mayoría Manda / Majority Rules

Motor de los videos de las series interactivas de YouTube Shorts:

- **La Mayoría Manda** (español): "Tu camino al millón", capítulos 1–8 (`millon2` = Cap. 1, `cap2` … `cap8`).
- **Majority Rules** (inglés): "Can the comments turn $100 into $1,000,000?", episodios 1–4 (`en1` … `en4`).

Lee **[RECETA.md](RECETA.md)** para saber cómo se hace un capítulo, la voz y el estado actual.

Carpetas:
- `motor/`: motor compartido desde el Cap. 6 / Ep. 2. Un capítulo entero sale con `./motor/build.sh cap6` (ver `motor/VOZ.md` para la voz).
- `capN/`, `enN/`, `millon2/`: código de cada capítulo (canvas + Playwright), voces (`voice/`) y sincronización.
- `avatar/`, `en1/kit/`: fotos de perfil, banners y portada de Facebook.
- `imagenes/`: imágenes finales del canal y miniaturas.
- Los videos finales no se guardan aquí (están en YouTube); se regeneran con el código.
