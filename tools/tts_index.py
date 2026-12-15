# audio/ 안에 있는 mp3 목록으로 audio/index.json 을 만든다(앱이 이 목록에 있는 문장만 녹음 파일로 읽음).
import json, os
keys = sorted(f[:-4] for f in os.listdir('audio') if f.endswith('.mp3'))
json.dump({'v': 1, 'keys': keys}, open('audio/index.json', 'w'), separators=(',', ':'))
print('index', len(keys))
