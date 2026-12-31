import {execFileSync} from 'node:child_process'
import {readdirSync} from 'node:fs'
const names=[['neutral','happy'],['surprised','thinking'],['talking','skeptical'],['determined','shy']]
for(const f of readdirSync('originals/sprites')){
 if(process.argv[3] && !f.match(process.argv[3]))continue
 const file='originals/sprites/'+f
 const [_,actor,i]=f.match(/(\w+)(\d).png/)
 const col=execFileSync('magick',[file,'-alpha','extract','-threshold','50%','-scale','1672x1!','-depth','8','gray:-'])
 const empty=[]
 for(let x=750;x<922;x++)if(col[x]<2)empty.push(x)
 const cut=empty.sort((a,b)=>Math.abs(a-836)-Math.abs(b-836))[0]??836
 console.log(f,cut,col[cut])
 if(process.argv[2]!=='export')continue
 for(let side=0;side<2;side++){
 const target='public/assets/'+actor+'-'+names[i][side]+'.webp'
 execFileSync('magick',[file,'-crop',(side?1672-cut:cut)+'x941+'+(side?cut:0)+'+0','+repage','-gravity','center','-background','none','-extent','860x941','-quality','96','-define','webp:method=6',target])
 }
}
