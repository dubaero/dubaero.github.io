'use strict';
(() => {
 const D=document, base=new URL('.',D.currentScript.src), W=556,H=754,S=4, enc=new TextEncoder();
 const source='https://www.mohw.go.kr/board.es?act=view&bid=0009&list_no=1488501&mid=a10402000000';
 const inst='신마산제일요양보호사교육원';
 const course=['신규자반','경력자반','국가자격소지자반','승급자반','기타 입력'];
 const fields={
  ledger:[['site','실습기관명'],['school','교육기관명',[inst,'기타 입력']],['course','교육과정명',course],['period','실습기간 (예: 12/14~12/18)']],
  cert:[['school','교육기관명',[inst,'기타 입력']],['course','교육과정 종류',course],['site','실습시설명'],['type','시설종류',['시설','재가','기타 입력']],['address','실습시설 주소'],['phone','실습시설 대표 연락처']]
 };
 const keys={ledger:['실습생 관리대장','붙임 7 · 62쪽 · 실습기관 보관용'],cert:['실습확인서','붙임 11 · 68쪽 · 기본정보 작성용']};
 const coords={
  ledger:{site:[123,178,244,11],school:[98,279,63,32],course:[165,279,31,30],period:[288,279,82,15]},
  cert:{school:[266,234,98,13],course:[369,234,101,13],site:[87,300,70,13],type:[163,300,70,13],address:[238,300,148,13],phone:[389,300,80,13]}
 };
 const make=(n,t,attrs={})=>Object.assign(D.createElement(n),{textContent:t,...attrs});
 const z=s=>String(s).padStart(10,'0');
 async function deflate(bin){return new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());}
 async function pdf(bytes,m,canvas){
  const w=canvas.width,h=canvas.height, rgba=canvas.getContext('2d').getImageData(0,0,w,h).data, stride=Math.ceil(w/8);
  const mask=new Uint8Array(stride*h);
  // PDF stencil with reversed Decode: 1 paints ink, 0 leaves the original unmodified.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(rgba[(y*w+x)*4+3]>=96)mask[y*stride+(x>>3)]|=128>>(x&7);
  const data=await deflate(mask),add=[],ofs={},img=m.size, stream=img+1;
  let offset=bytes.length;
  function write(...xs){for(const x of xs){const b=typeof x==='string'?enc.encode(x):x;add.push(b);offset+=b.length;}}
  function obj(n,...xs){ofs[n]=offset;write(n+' 0 obj\n',...xs,'\nendobj\n');}
  write('\n');
  obj(m.res,m.resObj.replace('/XObject <<','/XObject << /ShinOverlay '+img+' 0 R '));
  obj(m.page,m.pageObj.replace(/\/Contents (\d+ 0 R)/,'/Contents [$1 '+stream+' 0 R]'));
  obj(img,'<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ImageMask true /BitsPerComponent 1 /Decode [1 0] /Filter /FlateDecode /Length '+data.length+' >>\nstream\n', data,'\nendstream');
  const draw='q\n0 0 0 rg\n'+W+' 0 0 '+H+' 0 0 cm\n/ShinOverlay Do\nQ\n';
  obj(stream,'<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream');
  const xref=offset;
  write('xref\n');Object.keys(ofs).map(Number).sort((a,b)=>a-b).forEach(n=>write(n+' 1\n'+z(ofs[n])+' 00000 n \n'));
  write('trailer\n<< /Size '+(stream+1)+' /Root 1 0 R /Prev '+m.prev+' >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob([bytes,...add],{type:'application/pdf'});
 }
 function mount(el){
  if(!el||el.dataset.officialMounted)return;
  el.dataset.officialMounted='yes';
  const wrap=make('section','');wrap.style.margin='1rem 0';
  const top=make('h2','공식 원본 양식에 직접 채우기');
  const blurb=make('p','보건복지부 2026 양성지침에서 실제 서식 페이지를 가져왔습니다. 왼쪽에서 고르거나 입력하면 오른쪽 원본 칸에 표시됩니다. 교육용 작성본이며 확인·평가·서명·직인은 자동으로 채우지 않습니다.');
  const a=make('a','보건복지부 공식 양성지침',{href:source,target:'_blank',rel:'noopener noreferrer'});
  const src=make('p','출처: ');src.append(a);
  const bar=make('div','');bar.style.cssText='display:flex;flex-wrap:wrap;gap:.5rem;margin:.75rem 0';
  const grid=make('div','');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:1rem;align-items:start';
  const controls=make('div','');controls.style.cssText='display:grid;gap:.6rem;min-width:0';
  const right=make('div','');right.style.minWidth='0';
  const frame=make('div','');frame.style.cssText='position:relative;width:100%;max-width:556px;aspect-ratio:556/754;border:1px solid #c8d9ce';
  const image=make('img','',{alt:'보건복지부 공식 서식 원본 미리보기'});image.style.cssText='display:block;width:100%;height:100%';
  const canvas=make('canvas','',{width:W*S,height:H*S});canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  frame.append(image,canvas);right.append(frame);grid.append(controls,right);
  const ctx=canvas.getContext('2d');ctx.scale(S,S);
  const hint=make('small','');hint.style.display='block';
  const status=make('p','');status.setAttribute('role','status');
  const original=make('a','빈 공식 서식 PDF',{target:'_blank',rel:'noopener noreferrer',className:'btn'});
  const download=make('button','📄 작성본 PDF 받기',{type:'button',className:'btn'});
  bar.append(original,download);wrap.append(top,blurb,src,bar,hint,status,grid);el.append(wrap);
  let section, active={},meta;
  function draw(){
   ctx.clearRect(0,0,W,H);
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#000';
   const bad=[];
   for(const [id,label] of fields[section]){
    const v=(active[id]?.value()||'').trim().replace(/\s+/g,' ');if(!v)continue;
    const [x,y,width,height]=coords[section][id];
    let size=9;const ft=s=>s+'px "Malgun Gothic","Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif';
    let lines=[v];
    for(;size>=6;size--){
     ctx.font=ft(size);lines=[v];
     if(ctx.measureText(v).width>width-2&&height>=27){
      const out=[];let part='';for(const c of v){if(part&&ctx.measureText(part+c).width>width-2){out.push(part);part=c;}else part+=c;} if(part)out.push(part);lines=out;
     }
     if(lines.length*size*1.15<=height&&lines.every(l=>ctx.measureText(l).width<=width-2))break;
    }
    if(size<6){bad.push(label);continue;}
    ctx.save();ctx.beginPath();ctx.rect(x,y-height/2,width,height);ctx.clip();
    lines.forEach((l,i)=>ctx.fillText(l,x+width/2,y+(i-(lines.length-1)/2)*size*1.12));ctx.restore();
   }
   download.disabled=bad.length>0;
   if(bad.length)status.textContent='원본 칸보다 긴 항목을 줄여 주세요: '+bad.join(', ');else status.textContent='';
   return !bad.length;
  }
  function render(k){
   section=k;active={};controls.replaceChildren();
   const [label,sub]=keys[k];
   hint.textContent=sub+(k==='ledger'?' · 원본의 예시행 바로 아래 첫 빈 줄에 입력합니다.':' · 실습이수자 개인정보, 확인·평가·서명은 비워 둡니다.');
   image.src=new URL(k+'.png',base);
   original.href=new URL(k+'.pdf',base);
   for(const [id,name,choices] of fields[k]){
    const label=make('label',name),inp=make('input','',{type:'text',maxLength:100,placeholder:'확인한 정보만 입력',autocomplete:'off'});
    inp.style.cssText='width:100%;box-sizing:border-box;display:block;padding:.4rem';
    let sel;
    if(choices){
     sel=make('select','');sel.style.cssText='width:100%;padding:.4rem;display:block';
     for(const c of ['선택하세요',...choices])sel.append(make('option',c,{value:c==='선택하세요'?'':c}));
     inp.hidden=true;inp.style.display='none';
     sel.addEventListener('change',()=>{inp.hidden=sel.value!=='기타 입력';inp.style.display=inp.hidden?'none':'block';draw();});label.append(sel);
    }
    label.append(inp);controls.append(label);inp.addEventListener('input',draw);
    active[id]={value:()=>sel&&sel.value!=='기타 입력'?sel.value:inp.value};
   }
   draw();
  }
  for(const k of Object.keys(keys)){
   const b=make('button',keys[k][0],{type:'button',className:'btn'});
   b.addEventListener('click',()=>{bar.querySelectorAll('[data-key]').forEach(other=>other.setAttribute('aria-pressed',String(other===b)));render(k);});
   b.dataset.key=k;b.setAttribute('aria-pressed',k==='ledger'?'true':'false');bar.insertBefore(b,original);
  }
  download.addEventListener('click',async()=>{
   await D.fonts?.ready;
   if(!draw())return;
   if(!Object.values(active).some(x=>x.value().trim())){status.textContent='먼저 작성할 항목을 하나 이상 고르거나 입력해 주세요.';return;}
   try{
    download.disabled=true;
    const k=section, saved=make('canvas','',{width:canvas.width,height:canvas.height});
    saved.getContext('2d').drawImage(canvas,0,0);
    meta??=await fetch(new URL('meta.json',base)).then(x=>{if(!x.ok)throw Error();return x.json();});
    const bytes=await fetch(new URL(k+'.pdf',base)).then(x=>{if(!x.ok)throw Error();return x.arrayBuffer();});
    const file=await pdf(new Uint8Array(bytes),meta[k],saved);
    const u=URL.createObjectURL(file),link=make('a','',{href:u,download:keys[k][0]+'_공식서식_작성본.pdf'});
    D.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
    status.textContent='공식 PDF의 원본 표에 입력한 칸을 표시한 작성본입니다. 확인과 서명은 직접 작성하세요.';
   }catch(e){status.textContent='PDF를 만들지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.';}
   finally{download.disabled=false;}
  });
  render('ledger');
 }
 window.CareOriginalForms={mount,pdf};
 const boot=()=>mount(D.getElementById('care-original-forms'));
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
