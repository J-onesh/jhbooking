# TTS-pipeline: artikler som MP3-lyd

Render `nordlysco-deploy/articles/*.html` til `nordlysco-deploy/assets/audio/<slug>.mp3`
med **Piper** (lokal neural TTS, dansk stemme `da_DK-talesyntese`). Lydfilerne
findes automatisk af `assets/js/lyd-afspiller.js` — ingen ændringer i artikler
påkræves; hvis en MP3 mangler, skjules "Lyt til artikel"-knappen.

## Engangsopsætning (på den maskine der skal renderes)

```bash
pip install piper-tts lameenc          # evt. i venv: python3 -m venv .venv && . .venv/bin/activate
python3 -m piper.download_voices da_DK-talesyntese-medium --data-dir tools/tts/models
```

Manuel download (hvis `download_voices` ikke findes i jeres piper-version):

```bash
mkdir -p tools/tts/models && cd tools/tts/models
curl -LO "https://huggingface.co/rhasspy/piper-voices/resolve/main/da/da_DK/talesyntese/medium/da_DK-talesyntese-medium.onnx"
curl -LO "https://huggingface.co/rhasspy/piper-voices/resolve/main/da/da_DK/talesyntese/medium/da_DK-talesyntese-medium.onnx.json"
# Verificér (checksum fra upstream, model-revision 5ec43b18):
sha256sum da_DK-talesyntese-medium.onnx
# forventet: b9271efd25f7b8494bbd28d48dd675c8c119daa284f3ee488008935f515f1241
```

## Brug

```bash
python3 tools/tts/render_audio.py                  # render alt der mangler eller er ændret siden
python3 tools/tts/render_audio.py --force          # tving genrender af alt
python3 tools/tts/render_audio.py --article hertil-og-ikke-laengere
python3 tools/tts/render_audio.py --engine dummy --out-dir /tmp/tts-test   # røntgen-test uden motor
```

- Output: 64 kbps mono MP3 (justér med `--bitrate`). En 15-minutters artikel
  bliver ca. 7 MB og syntetiseres på ~1–3 min på en almindelig CPU.
- Skrivende: scriptet springer artikler over hvor MP3'en er nyere end HTML'en —
  kør det gerne som cron-job eller i deploy-bygget.

## Kvalitet og licens (læs før drift)

- `da_DK-talesyntese` er en **medium-tier neural mandestemme** — fin til tilgængelighed
  og "lyt til artikel", men markant mere syntetisk end premium stemmer fra
  Azure/Google/ElevenLabs/OpenAI (som alle har gode danske neural-stemmer).
- Licens: modelkortet angiver **CC0** (OpenMandriva's pakke angiver MIT), men
  en uafhængig benchmark (loudness.ai, okt. 2026) peger på at stemmen er fintrimmet
  fra Lessac-indspilninger, hvis license er ikke-kommerciel — jf. derfor jeres
  juridiske holdning før kommerciel brug. Alternativer: cloud-TTS-API (nogle få kroner
  pr. artikel) eller en egentrænet stemme.
- Vil I skifte motor: alt TTS-relevant ligger i `synth_piper()`/`synth_dummy()` i
  `render_audio.py` — tilføj f.eks. en `synth_api()` der kalder jeres foretrukne
  tjeneste og skriver WAV/MP3, og udvid `--engine`.

## Sådan hænger det sammen på siden

1. Artikel-HTML extract → ren taletekst (titel + dek + brødtekst; kilder/referencer
   og sagsnumre i paranteser fravælges bevidst).
2. Piper syntetiserer hele teksten ét sted (ingen chunking nødvendig).
3. WAV → MP3 (lameenc, mono) → `assets/audio/<slug>.mp3`.
4. `lyd-afspiller.js` (allerede integreret i artiklerne) afslutter stien
   `../assets/audio/<slug>.mp3` og viser afspiller kun hvis filen findes.