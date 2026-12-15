# 고정 문장을 자연스러운 음성(Kokoro, Apache-2.0)으로 만들어 out/<키>.mp3 로 저장한다.
# 사용: python tools/tts_gen.py <shard> <shards> [모델경로] [음성경로]
import json, os, sys, time
import numpy as np, lameenc
from kokoro_onnx import Kokoro
shard, shards = int(sys.argv[1]), int(sys.argv[2])
model = sys.argv[3] if len(sys.argv) > 3 else '/tmp/kok/kokoro.onnx'
voices = sys.argv[4] if len(sys.argv) > 4 else '/tmp/kok/voices.bin'
limit = int(os.environ.get('TTS_LIMIT', '0'))
items = json.load(open('tools/tts_list.json', encoding='utf8'))
todo = [x for i, x in enumerate(items) if i % shards == shard and not os.path.exists('audio/%s.mp3' % x['k'])]
if limit: todo = todo[:limit]
os.makedirs('out', exist_ok=True)
k = Kokoro(model, voices)
t0 = time.time(); ok = 0
for x in todo:
    try:
        lang = 'en-gb' if x['v'].startswith('b') else 'en-us'
        s, sr = k.create(x['t'], voice=x['v'], speed=float(x.get('s', 1)), lang=lang)
        s = np.concatenate([np.zeros(int(sr * 0.12), dtype=np.float32), s.astype(np.float32), np.zeros(int(sr * 0.2), dtype=np.float32)])
        pcm = (np.clip(s, -1, 1) * 32767).astype('<i2').tobytes()
        enc = lameenc.Encoder(); enc.set_bit_rate(48); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
        open('out/%s.mp3' % x['k'], 'wb').write(enc.encode(pcm) + enc.flush()); ok += 1
    except Exception as e:
        print('FAIL', x['k'], str(e)[:200], flush=True)
print('shard', shard, 'made', ok, 'of', len(todo), 'in', round(time.time() - t0), 's', flush=True)
