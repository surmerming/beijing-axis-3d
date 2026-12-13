import pathlib,time,json,mlx_whisper
model=next((pathlib.Path.home()/'.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo/snapshots').glob('*/weights.safetensors')).parent
for i,(_,name,text) in enumerate(json.load(open('guide.json')),1):
 if i<15: continue
 f=pathlib.Path('Qwen3-TTS')/('%02d-%s.mp3'%(i,name))
 for k in range(75):
  if f.exists() and f.stat().st_size>28000:break
  time.sleep(2)
 else:break
 out=mlx_whisper.transcribe(str(f),path_or_hf_repo=str(model),language='zh',temperature=0,initial_prompt='北京中轴线。')['text']
 print(i,out,flush=True)
