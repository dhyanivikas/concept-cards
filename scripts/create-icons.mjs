import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
function crc(buffer) { let n=0xffffffff; for(const byte of buffer){n^=byte;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);}return(n^0xffffffff)>>>0; }
function chunk(name,data){const type=Buffer.from(name),length=Buffer.alloc(4),sum=Buffer.alloc(4);length.writeUInt32BE(data.length);sum.writeUInt32BE(crc(Buffer.concat([type,data])));return Buffer.concat([length,type,data,sum]);}
for(const size of [192,512]){
 const raw=Buffer.alloc((size*4+1)*size);
 function segment(px,py,ax,ay,bx,by){const d=(bx-ax)**2+(by-ay)**2,t=Math.max(0,Math.min(1,((px-ax)*(bx-ax)+(py-ay)*(by-ay))/d));return Math.hypot(px-ax-t*(bx-ax),py-ay-t*(by-ay));}
 const segments=[[118,208,256,134],[256,134,394,208],[394,208,256,282],[256,282,118,208],[118,274,256,348],[256,348,394,274],[118,340,256,414],[256,414,394,340]];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const px=(x+.5)*512/size,py=(y+.5)*512/size;
  const ink=segments.some(s=>segment(px,py,...s)<11),color=ink?[244,248,237]:[40,90,77];const offset=y*(size*4+1)+1+x*4;
  raw[offset]=color[0];raw[offset+1]=color[1];raw[offset+2]=color[2];raw[offset+3]=255;
 }
 const header=Buffer.alloc(13);header.writeUInt32BE(size);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
 writeFileSync(`public/icon-${size}.png`,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
