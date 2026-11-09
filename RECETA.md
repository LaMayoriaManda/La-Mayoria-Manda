# La Mayoría Manda / Majority Rules — receta del proyecto

Última actualización: 9 nov 2026. Hecho con Claude. Este repositorio es la copia de seguridad del "motor" de los videos.

## Canales
- **Español: La Mayoría Manda** (@LaMayoriaManda, UCj388VHkKAW28QWzsRxUbxw). Serie "Tu camino al millón".
  - Caps 1 a 5 publicados. Cap 5: https://youtube.com/shorts/_F6ZO9J7IUE
  - Cruce 5: A Tu propia tienda · B Contenedor de China · C Influencer famoso · D Todo a cripto.
  - Votos vistos hasta el 9 nov (contar todos antes del Cap 6): A: @Abdiel-q3u, @uhh_ahh, @OsvaldoBurdiles-j6w ("la primera") y uno más ("como el de arriba, la A"). Los primeros en votar salen en el Cap 6.
- **Inglés: Majority Rules** (@TheMajorityRules, UCsmOthGF16HjeTTTsuDS3xA). Serie "Can the comments turn $100 into $1,000,000?". Historia propia: la deciden solo los votos en inglés.
  - Ep 1 publicado: https://youtube.com/shorts/0AKMq2ef2kg
  - Cruce 1: A Lemonade stand · B Broken phone · C Candy resale. Se vota por comentarios; los primeros salen en el Ep 2.
  - Pendiente: miniatura (requiere verificar el teléfono), foto de perfil y banner, descripción del canal.
- **Facebook**: página "La Mayoria Manda" creada; portada hecha. No se sube "Tu camino al millón": esperar a la próxima serie para publicar ahí (decidido el 9 nov).

## Formato que funciona (no cambiar sin datos)
- Gancho en 1–3 s con lo que está en juego (no con "¡ganó la A!"; eso va en el segundo 2–3).
- Subtítulos de una palabra, centrados (x 540, y 1165, tamaño 96); números y palabras clave en dorado.
- Fondos de escena desenfocados más viñeta; peón grande con expresiones; chistes visuales.
- Nombres de los votantes en pantalla; botón de SUSCRÍBETE animado al final.
- Duración: ~40–55 s. Español: 4 opciones. Inglés: 3 opciones.
- Zona segura de Shorts: x 100–980 arriba, x 100–857 por debajo de y 960, nada importante por debajo de y 1340.

## Voz (Google AI Studio → Generate speech)
- Modelo gemini-3.8-flash-tts, voz **Mako**.
- Estilo ES: "Energetic, charismatic narrator of a viral YouTube Shorts story series, neutral Latin American Spanish accent. Brisk but clear pace like a storyteller hooking the viewer. Build suspense before every number, take short dramatic pauses at each ellipsis, sound excited on wins, playful on funny moments and a bit deflated on setbacks. End questions with real curiosity."
- Estilo EN: "Energetic, charismatic male narrator of a viral YouTube Shorts story series, natural American English, low and grounded voice. Fast, fluent, connected delivery: say each sentence in one smooth breath and never pause in the middle of a phrase. Natural rising and falling intonation like a real YouTuber talking, not robotic. Sound excited on big moments, playful and a little cheeky on the funny lines, real curiosity on questions."
- En inglés: nada de "..." a mitad de frase (corta frases que van juntas). Usar comas.
- Antes de descargar, comprobar que el reproductor diga la duración completa (si dice 0:00, el archivo sale vacío): regenerar.

## Cómo se hace un capítulo (carpeta capN o epN)
1. Copiar el capítulo anterior: lib.js, shared.js, _props.js, render.js, stills_story.js, index.html, voice/build.py, voice/build_warp.py, audio_*.py.
2. Escribir _head.js (mundo, línea de tiempo, opciones, CAPS estimados), _sc.js (escenas), _hud.js (textos), _over.js (gancho, opciones, final) y _main.js.
3. Unir: `cat _head.js _props.js [_world.js] _sc.js _hud.js _over.js _main.js > capN.js` (en1 usa en1.js y tr.js para inglés). En cap5 el orden es `_head.js _props.js _sc.js sc_helpers.js _hud.js _over.js _main.js`.
4. Voz: guardar el WAV como voice/mako_raw.wav y convertirlo: `ffmpeg -i voice/mako_raw.wav -ac 1 -ar 44100 -sample_fmt s16 voice/mako.wav`.
5. En voice/build.py, rellenar CH (bloque → [(texto, inicio, fin)]) con los tiempos de habla. '|' reparte el texto entre tramos de voz; 'palabra~n' cuenta como n letras (para "$100" dicho "a hundred dollars").
6. En voice/build_warp.py, ajustar WIN (ventana de cada bloque), DIVES y END. Ejecutar desde la carpeta del capítulo (sin `| head`): `python3 voice/build_warp.py` → sync.js y voice/warp.json.
7. Revisar fotogramas: `node render.js stills 1.0 5.0 ...` (tiempos de salida) y armar una hoja de contactos.
8. Renderizar en paralelo: `node render.js v 0 1 & node render.js v 2 3 & node render.js v 4 5`; unir con `ffmpeg -f concat -safe 0 -i list.txt -c copy video.mp4`.
9. Audio: `python3 audio_X.py voice/warp.json voice out/audio_final.wav` (música chiptune + efectos en tiempo de historia + voz). Objetivo ≈ −14 LUFS.
10. Unir: `ffmpeg -i video.mp4 -i audio_final.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`.
11. Miniatura: `node thumb.js` (1080×1920).

## Al subir a YouTube
Título + descripción con 7 hashtags relacionados (los 3 primeros salen encima del título), "No es para niños", etiquetas, idioma y categoría (Entretenimiento). La pregunta de IA la responde el dueño del canal (se marcó "Sí"). Después de publicar, comprobar en la página del video que los hashtags sean enlaces. Fijar un comentario "Comenta tu letra…". Responder comentarios.

## Lecciones (9 nov)
- Publicar rápido y constante, no perfecto: una sola toma de voz salvo errores; meta de 1 capítulo cada 1–2 días.
- Cap 4 llegó a 500+ vistas y Cap 5 a 200+: comparar retención antes del Cap 6.
- Ajustes del canal pendientes en ambos: palabras clave, descripción y etiquetas predeterminadas de subida.
- Desde el 1 feb 2027: 20 M de vistas de Shorts en 90 días para entrar al Programa de Socios (nuevos) y 10 M cada 90 días para cobrar anuncios en Shorts. Concentrar vistas en los 2 canales; TikTok, Instagram y Facebook como vitrina.

## Videos de referencia estudiados (9 nov)

### @whatif.sim (TikTok, 63 s): mismo método que este motor (video por código, render y revisión de cuadros)
Probar desde el Cap 6:
- **Primer cuadro que se entienda sin sonido**, con contraste de números: abre con "3:12 AM · 6 views" y a los 6 s llega a 2,6 M. El Cap 5 abrió con "¡Ganó la A, cinco a tres!", justo lo que evita la regla del gancho; el Cap 4 abrió con "Triple empate… un solo voto lo decidió". Mirar en la retención si eso pesó en la diferencia de vistas.
- **Objeciones cada 10–14 s**: alguien dice lo que piensa quien mira ("nobody ever shows how", "but I can't code", "how much does that cost?"). Aquí: comentarios de votantes en pantalla. Solo comentarios reales; nunca inventar uno con el nombre de alguien.
- **Etiqueta superior que cambia en cada tramo**, con marcas de progreso. Hoy es fija ("TU CAMINO AL MILLÓN · CAP. 5"); probar con "$9.000 EN ZAPATOS", "EL CAMIÓN NO CABE".
- **Un número gigante contando en el centro** en el mejor momento del capítulo (él cuenta hasta ~35 M y de 0 a 352 autos), además de la píldora de dinero.

Ya estamos a su nivel: ritmo (él, un corte cada 3,9 s; Cap 5, unos 3,7 s por bloque) y volumen (él, −14,6 LUFS; meta nuestra, −14).
No cambiar sin datos: subtítulos de una palabra (él usa de 1 a 3).
Pasos suyos que vale adoptar: comprobar si la idea ya la publicó alguien antes de hacerla, y buscar una fuente para cada número de los "Dato real".
Idea para la próxima serie: "¿Y si…?", con los comentarios votando qué pasa; la votación es lo que la haría distinta a la suya.
Cuidado: sus 56 videos y ~35 M de vistas son cifras que él mismo declara, y el video termina vendiendo su tutorial.

### @davidalbarranyt (TikTok, 77 s): canales "faceless" de videos largos
Método: buscar con vidIQ canales en inglés que crecen, pedirle a Claude 12 ideas basadas en ese canal, pasarle la transcripción del video más popular para copiar el formato, y generar el video en otra plataforma.
- No aplica a Shorts: sus ingresos son de videos largos (142,6 mil vistas y 44,8 mil horas, unos 19 min por vista, 901,75 €; 181,3 mil vistas y 46,5 mil horas, unos 15 min por vista, 783 € según él). La plataforma admite guiones de hasta 4.500 palabras (~30 min).
- No copiar formato ni transcripciones de otros canales: no queremos parecer copia.
- Único uso útil: encontrar nichos en crecimiento con vidIQ y escribir las ideas desde cero.

### Normas de YouTube a vigilar (política de monetización, consultada el 9 nov)
- No se monetiza contenido hecho con IA y plantillas genéricas que parezca producido en masa, ni personajes puestos una y otra vez en la misma situación con el mismo resultado. Sí se permite una serie donde cada video tenga historia propia: cada capítulo debe sentirse distinto.
- Tampoco se monetizan personajes de IA que se presenten como expertos en finanzas: mantener la serie claramente como juego, sin que suene a consejo.
