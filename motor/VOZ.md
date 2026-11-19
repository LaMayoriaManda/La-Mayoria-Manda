# Voz automática

## Vía principal: Google AI Studio (más abajo)
**Decidido el 11 nov: la voz se sigue haciendo en Google AI Studio**, que no cuesta nada. Speko queda solo anotado, por si algún día hace falta.

## Alternativa probada (no se usa): Speko, sin abrir Chrome
Claude puede generar la toma completa con el conector Speko, que usa el **mismo modelo** de AI Studio (gemini-3.8-flash-tts) con la **voz Mako**.
Probado el 11 nov con el guion entero del Cap 7: 57,1 s, la alineación encontró las 32 frases, lo descartado es silencio (−41 dB) y 0 solapes.
Costo: ~$0,012 por capítulo, descontado de un saldo de regalo de $10 (2 nov; quedan $9,86). Es un servicio de pago: al acabarse el regalo habría que cargar saldo.
Pasos:
1. Guion: `cd capN && node ../motor/render.js dump && python3 ../motor/guion.py` (escribe `voice/script.txt` y el estilo).
2. `audio.synthesize` de Speko con este cuerpo (texto = `voice/script.txt` tal cual, con un salto de línea por bloque; instrucciones = el estilo que imprime guion.py):
   ```json
   {"text": "<voice/script.txt>", "intent": {"language": "es", "optimizeFor": "accuracy"}, "voice": "Mako",
    "model": "gemini-3.8-flash-tts", "instructions": "<estilo>",
    "constraints": {"allowedProviders": {"tts": ["gemini:gemini-3.8-flash-tts"]}}}
   ```
   (en inglés: `"language": "en"`). El resultado se guarda como un .wav local: copiarlo a `capN/voice/mako_raw.wav`.
3. `./motor/build.sh capN`. Revisar `out/align.txt`.
Cada toma sale un poco distinta: generar una vez y quedarse con ella.

## Google AI Studio → GitHub → motor (la que se usa)
La voz (Mako, Gemini TTS) se genera en el Chrome del dueño del canal y llega al repositorio sin descargar nada.
Lo hace Claude con Claude in Chrome; también se puede hacer a mano (descargar el WAV y subirlo a `<cap>/voice/mako_raw.wav`).

## 1. Guion
```
cd capN && node ../motor/render.js dump && python3 ../motor/guion.py
```
Imprime el estilo y el texto (un bloque por línea) y los guarda en `voice/script.txt`.
Toma natural, sin `<long pause>`: la alineación forzada (`motor/fa.py`) ya encuentra cada frase.
En inglés, nada de "..." a mitad de frase.

## 2. AI Studio (aistudio.google.com/generate-speech)
Modelo gemini-3.8-flash-tts · voz **Mako** · pegar estilo y texto · Ctrl+Enter.
Pantalla nueva (12 nov): Playground → "Create new dialog" → en "Speaker settings" (derecha) buscar **Mako** y elegirla → en el bloque, menú "Style" → escribir el estilo en "Describe the voice style" + Enter → poner el texto en el `textarea` del bloque (con JavaScript, para no meter saltos de línea a mano):
```js
const ta=document.querySelector('textarea'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta, "<voice/script.txt>"); ta.dispatchEvent(new Event('input',{bubbles:true})); ta.focus();
```
→ Ctrl+Enter. Para el segundo idioma basta cambiar el estilo y el texto en la misma pestaña (la voz se queda en Mako). El aviso de cookies de abajo no estorba: no hace falta aceptarlo.
El WAV de Gemini trae una cabecera rara (scipy no lo lee): no importa, `build.sh` lo convierte con ffmpeg.
Antes de copiar, comprobar que el reproductor tenga la duración completa (si dice 0:00, regenerar).
Comprobar también con qué cuenta está abierta la pestaña (el /u/N de la dirección).

En la pestaña de AI Studio, este código añade un botón rojo que copia el audio al portapapeles
(el clic tiene que ser real, en el botón; `capN` es la carpeta del capítulo):
```js
document.getElementById('__lmm')?.remove(); const b=document.createElement('button'); b.id='__lmm'; b.textContent='COPIAR AUDIO';
Object.assign(b.style,{position:'fixed',left:'20px',top:'20px',zIndex:999999,width:'220px',height:'90px',background:'#ff2d2d',color:'#fff',font:'900 22px sans-serif',borderRadius:'14px'});
b.onclick=async()=>{ const s=document.querySelector('audio').src; const i=s.indexOf(','); try{ await navigator.clipboard.writeText('LMMWAV:capN:'+s.slice(i+1)); b.textContent='OK '+(s.length-i-1); }catch(e){ b.textContent='ERR '+e.name; } };
document.body.appendChild(b);
```

**Cambio del 15 nov:** al terminar de generar, el `<audio>` de la página trae solo un trocito (0,04 s): la toma completa se reproduce aparte. Pulsar una vez **Play** en el reproductor de abajo (y pausar) hace que el `<audio>` cargue la toma entera (`data:audio/wav`, ~3,2 MB de texto para ~50 s); recién ahí sirve el botón COPIAR AUDIO. El reproductor queda tapado por el aviso de cookies: se puede ocultar con JavaScript (`.glue-cookie-notification-bar`) sin aceptarlo. El botón de descarga (Download) no responde a clics por código.

**Cambio del 18 nov:** con tomas largas (~55 s) el `<audio>` de la página se queda en 0,04 s aunque se pulse Play. Lo que funciona: **antes de generar**, enganchar la reproducción y capturar los trozos:
```js
window.__bufs=[]; const o=AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start=function(w,...r){ if(this.buffer) window.__bufs.push({w:w||0, ch:this.buffer.getChannelData(0).slice(), sr:this.buffer.sampleRate}); return o.call(this,w,...r) };
```
Ctrl+Enter, esperar a que el total de segundos (suma de `ch.length/sr` en `__bufs`) deje de crecer, y que el botón COPIAR AUDIO arme el WAV: ordenar `__bufs` por `w`, escribir PCM 16 bits mono a 24 kHz con cabecera RIFF y copiar `'LMMWAV:<tag>:'+base64`. Para la toma siguiente basta `window.__bufs=[]`. Así salieron las 4 tomas del Cap 12 y el Ep 8.

### En la PC del dueño (Windows, desde el 15 nov): sin GitHub
Con el motor instalado en la PC (ver RECETA, "Entorno local"), el audio va del portapapeles al archivo con PowerShell, después del clic real en COPIAR AUDIO:
```powershell
$c = Get-Clipboard -Raw; $p = 'LMMWAV:capN:'; if ($c.StartsWith($p)) { [IO.File]::WriteAllBytes('...\capN\voice\mako_raw.wav', [Convert]::FromBase64String($c.Substring($p.Length).Trim())) }; Set-Clipboard -Value ' '
```

## 3. GitHub (página de subida de la rama de trabajo; solo en el entorno de la nube)
Abrir `https://github.com/LaMayoriaManda/La-Mayoria-Manda/upload/<rama>/capN/voice`, ejecutar esto, pulsar Ctrl+V:
```js
window.__got=null; document.addEventListener('paste', e=>{ window.__got = e.clipboardData.getData('text/plain'); e.preventDefault(); }, true);
const ta=document.createElement('textarea'); ta.id='__lmmta'; Object.assign(ta.style,{position:'fixed',left:'10px',top:'10px',width:'120px',height:'40px',zIndex:999999}); document.body.appendChild(ta); ta.focus();
```
y después esto, que convierte el texto en `mako_raw.wav` y lo pone en el formulario de subida
(comprueba que la etiqueta sea la del capítulo y que el archivo empiece por RIFF):
```js
const g=window.__got||''; const m=g.match(/^LMMWAV:(\w+):/); let info={len:g.length, tag:m&&m[1]};
if(m && m[1]==='capN'){ const bin=atob(g.slice(m[0].length)); const u8=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
  const dv=new DataView(u8.buffer); info.riff=String.fromCharCode(...u8.slice(0,4)); info.sr=dv.getUint32(24,true); info.bytes=u8.length;
  const dt=new DataTransfer(); dt.items.add(new File([u8],'mako_raw.wav',{type:'audio/wav'})); const inp=document.getElementById('upload-manifest-files-input'); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true})); }
document.getElementById('__lmmta').remove(); JSON.stringify(info)
```
Mensaje del commit ("Voz del Cap N (Mako)") → Commit changes. En el entorno: `git pull --rebase origin <rama>`.

## 4. Video
```
./motor/build.sh capN              # español
./motor/build.sh enN              # inglés; si pasa de ~55 s: echo 1.12 > enN/voice/tempo (acelera la voz sin cambiar el tono)
```
Revisar `out/align.txt` (cada frase con su tiempo) y una hoja de contactos (`motor/sheet.sh`).
