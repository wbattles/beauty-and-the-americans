from pathlib import Path
import numpy as np, soundfile as sf, subprocess
folder=Path(__file__).parent
track,sr=sf.read(next(folder.glob('music-48s*.wav')))
assert len(track)==sr*48
# The second eight bars repeat the first. Borrow the uninterrupted turnaround
# at 24s so that the closing chord sustains through the next downbeat.
t=np.arange(len(track))/sr
t[t>24]-=48
weight=np.minimum(np.clip((t+1.28)/.43,0,1), np.clip((2.90-t)/.46,0,1))[:,None]
weight=.5-.5*np.cos(weight*np.pi)
loop=track*np.cos(weight*np.pi/2)+np.roll(track,len(track)//2,axis=0)*np.sin(weight*np.pi/2)
# Encode guard audio outside the loop boundaries to absorb codec padding.
n=sr*12//25
sf.write(folder/'loop.wav',np.concatenate((loop[-n:],loop,loop[:n])),sr)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(folder/'loop.wav'),'-b:a','224k','public/assets/campus.mp3'],check=True)
