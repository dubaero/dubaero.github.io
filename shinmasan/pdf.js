'use strict';
async function nativePdf(title,headers,rows){
 await document.fonts?.ready;
 const W=1190,H=1684,margin=113,width=W-2*margin;
 let canvas,ctx,y;const renders=[];
 const colors=['#263331','#1F7268','#EEF6F0','#C9DAD0'];
 const shares=headers.length===2?[.25,.75]:headers.map(()=>1/headers.length);
 const sizes=shares.map(x=>Math.floor(width*x));sizes[sizes.length-1]+=width-sizes.reduce((a,b)=>a+b,0);
 const body='25px Pretendard,"Malgun Gothic",sans-serif', bold='700 '+body;
 const split=(s,max,font)=>{ctx.font=font;const out=[];for(const para of String(s??'').split('\n')){let l='';for(const c of para){if(ctx.measureText(l+c).width>max&&l){out.push(l);l=c;}else l+=c;}out.push(l);}return out;};
 function writeRow(parts,isHeader=false){
  const h=parts.reduce((max,x)=>Math.max(max,x.length),1)*36+22;let x=margin;
  parts.forEach((ls,i)=>{ctx.fillStyle=isHeader||headers.length===2&&i===0?colors[2]:'#fff';ctx.fillRect(x,y,sizes[i],h);ctx.strokeStyle=colors[3];ctx.lineWidth=2;ctx.strokeRect(x,y,sizes[i],h);ctx.font=isHeader?bold:body;ctx.fillStyle=colors[0];ls.forEach((l,j)=>ctx.fillText(l,x+12,y+12+j*36));x+=sizes[i];});
  y+=h;
 }
 const newPage=()=>{
  canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,W,H);ctx.textBaseline='top';
  ctx.fillStyle=colors[1];ctx.font='700 39px Pretendard,"Malgun Gothic",sans-serif';ctx.fillText(title,margin,margin-15,width);
  ctx.font=body;ctx.fillStyle=colors[0];ctx.fillText('신마산제일요양보호사교육원  ·  교육용 예시',margin,margin+52,width);
  y=margin+110;writeRow(headers.map((h,i)=>split(h,sizes[i]-24,bold)),true);
 };
 const finish=()=>new Promise((res,rej)=>canvas.toBlob(async b=>{try{if(!b)throw Error('PDF image');renders.push(new Uint8Array(await b.arrayBuffer()));res();}catch(e){rej(e);}},'image/jpeg',.91));
 newPage();
 for(const row of rows){
  const ls=row.map((cell,i)=>split(cell,sizes[i]-24,body));let at=0,total=Math.max(1,...ls.map(c=>c.length));
  while(at<total){let room=Math.floor((H-margin-y-25)/36);if(room<1){await finish();newPage();room=Math.floor((H-margin-y-25)/36);}
   const max=Math.min(room,total-at);writeRow(ls.map(a=>a.slice(at,at+max)));at+=max;
  }
 }
 await finish();
 const parts=[],offsets=[0],enc=new TextEncoder();let pos=0;
 const add=(d)=>{const a=typeof d==='string'?enc.encode(d):d;parts.push(a);pos+=a.length;};
 const obj=(i,...xs)=>{offsets[i]=pos;add(i+' 0 obj\n');xs.forEach(add);add('\nendobj\n');};
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+renders.length+' /Kids ['+renders.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 renders.forEach((bin,i)=>{
  const n=3+i*3;obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents '+(n+1)+' 0 R /Resources << /XObject << /Im '+(n+2)+' 0 R >> >> >>');
  const bytes='q\n595 0 0 842 0 0 cm\n/Im Do\nQ\n';obj(n+1,'<< /Length '+bytes.length+' >>\nstream\n'+bytes+'endstream');
  obj(n+2,'<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bin.length+' >>\nstream\n',bin,'\nendstream');
 });
 const xref=pos;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});
}
