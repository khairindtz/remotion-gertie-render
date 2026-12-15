#!/usr/bin/env bash
set -e
export TMPDIR="$PWD/tmp"
mkdir -p voice work tmp
python3 -m pip install -q piper-tts numpy
base="https://huggingface.co/rhasspy/piper-voices/resolve/main"
for spec in "en/en_US/ryan/medium/en_US-ryan-medium" "en/en_US/joe/medium/en_US-joe-medium" "en/en_GB/alan/medium/en_GB-alan-medium"; do
  name=$(basename "$spec")
  curl -fsSL --retry 3 -o "voice/$name.onnx" "$base/$spec.onnx"
  curl -fsSL --retry 3 -o "voice/$name.onnx.json" "$base/$spec.onnx.json"
done
ls -lh voice/
python3 tools/voice_multi.py script.json voice.wav work/words.json
python3 tools/captions_big.py work/words.json captions.ass --keys "toolbox,hammer,house,houses,tools,build,builds,built,giant,empty,upside-down,smaller,brave,five,minute"
python3 audio.py
ffmpeg -v error -y -i mix_raw.wav -c:a flac mix_raw.flac
ls -lh voice.wav captions.ass mix_raw.flac work/words.json
