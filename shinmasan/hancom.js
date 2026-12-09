let DOCN='문서';
const xe = s => String(s).replace(/[⟦⟧]/g,'').replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---- ZIP 만들기 (압축 없이 저장) ---- */
const CRC_T=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC_T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
function zipStore(entries){ /* entries: [[name, Uint8Array|string]] */
  const enc=new TextEncoder(), parts=[], cen=[]; let off=0;
  for(const [name,data0] of entries){
    const data=typeof data0==="string"?enc.encode(data0):data0, nb=enc.encode(name), crc=crc32(data);
    const lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);
    lh.setUint32(14,crc,true);lh.setUint32(18,data.length,true);lh.setUint32(22,data.length,true);lh.setUint16(26,nb.length,true);
    parts.push(new Uint8Array(lh.buffer),nb,data);
    const ch=new DataView(new ArrayBuffer(46));
    ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0x0800,true);
    ch.setUint32(16,crc,true);ch.setUint32(20,data.length,true);ch.setUint32(24,data.length,true);ch.setUint16(28,nb.length,true);ch.setUint32(42,off,true);
    cen.push(new Uint8Array(ch.buffer),nb); off+=30+nb.length+data.length;
  }
  const cs=cen.reduce((n,a)=>n+a.length,0), end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,entries.length,true);end.setUint16(10,entries.length,true);end.setUint32(12,cs,true);end.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(end.buffer)]);
}
/* ---- 2026.11.26 워드·한글(.hwpx)·PDF 받기 ---- */
// Native HWPML page coordinates are 1/7200 inch. Keep 20 mm margins in Hancom;
// derive every main-table column from that same printable width.
const HX_PAGE_W=59528,HX_PAGE_H=84186,HX_MARGIN=5669,HX_BODY_W=HX_PAGE_W-2*HX_MARGIN;
const HX_BODY_LINE=1800,HX_CELL_X=675,HX_CELL_Y=525,HX_TITLE_LINE=2025,HX_SIGN_LINE=2138;
const HXNS='xmlns:ha="http://www.hancom.co.kr/hwpml/2011/app" xmlns:hp="http://www.hancom.co.kr/hwpml/2011/paragraph" xmlns:hs="http://www.hancom.co.kr/hwpml/2011/section" xmlns:hc="http://www.hancom.co.kr/hwpml/2011/core" xmlns:hh="http://www.hancom.co.kr/hwpml/2011/head"';
function hxHeader(){
 const L=['HANGUL','LATIN','HANJA','JAPANESE','OTHER','SYMBOL','USER'];
 const ff=L.map(l=>`<hh:fontface lang="${l}" fontCnt="2"><hh:font id="0" face="맑은 고딕" type="TTF" isEmbedded="0"/><hh:font id="1" face="맑은 고딕" type="TTF" isEmbedded="0"/></hh:fontface>`).join('');
 const seven=(v)=>`hangul="${v}" latin="${v}" hanja="${v}" japanese="${v}" other="${v}" symbol="${v}" user="${v}"`;
 const bd=(t,c)=>['left','right','top','bottom'].map(s=>`<hh:${s}Border type="${t}" width="0.25 mm" color="${c}"/>`).join('');
 const bf=(id,t,fill)=>`<hh:borderFill id="${id}" threeD="0" shadow="0" centerLine="NONE" breakCellSeparateLine="0"><hh:slash type="NONE" Crooked="0" isCounter="0"/><hh:backSlash type="NONE" Crooked="0" isCounter="0"/>${bd(t,'#555555')}<hh:diagonal type="SOLID" width="0.1 mm" color="#000000"/>${fill?`<hc:fillBrush><hc:winBrush faceColor="${fill}" hatchColor="#999999" alpha="0"/></hc:fillBrush>`:''}</hh:borderFill>`;
 const cp=(id,h,bold,f,sp)=>`<hh:charPr id="${id}" height="${h}" textColor="#000000" shadeColor="none" useFontSpace="0" useKerning="0" symMark="NONE" borderFillIDRef="1"><hh:fontRef ${seven(f||0)}/><hh:ratio ${seven(100)}/><hh:spacing ${seven(sp||0)}/><hh:relSz ${seven(100)}/><hh:offset ${seven(0)}/>${bold?'<hh:bold/>':''}<hh:underline type="NONE" shape="SOLID" color="#000000"/><hh:strikeout shape="NONE" color="#000000"/><hh:outline type="NONE"/><hh:shadow type="NONE" color="#B2B2B2" offsetX="10" offsetY="10"/></hh:charPr>`;
 const pp=(id,al,ls,before=0,after=0,keep=false,lineType='FIXED')=>`<hh:paraPr id="${id}" tabPrIDRef="0" condense="0" fontLineHeight="0" snapToGrid="0" suppressLineNumbers="0" checked="0"><hh:align horizontal="${al}" vertical="BASELINE"/><hh:heading type="NONE" idRef="0" level="0"/><hh:breakSetting breakLatinWord="KEEP_WORD" breakNonLatinWord="KEEP_WORD" widowOrphan="0" keepWithNext="${keep?1:0}" keepLines="0" pageBreakBefore="0" lineWrap="BREAK"/><hh:autoSpacing eAsianEng="0" eAsianNum="0"/><hh:margin><hc:intent value="0" unit="HWPUNIT"/><hc:left value="0" unit="HWPUNIT"/><hc:right value="0" unit="HWPUNIT"/><hc:prev value="${before}" unit="HWPUNIT"/><hc:next value="${after}" unit="HWPUNIT"/></hh:margin><hh:lineSpacing type="${lineType}" value="${ls}" unit="HWPUNIT"/><hh:border borderFillIDRef="1" offsetLeft="0" offsetRight="0" offsetTop="0" offsetBottom="0" connect="0" ignoreMargin="0"/></hh:paraPr>`;
 return `<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><hh:head ${HXNS} version="1.4" secCnt="1"><hh:beginNum page="1" footnote="1" endnote="1" pic="1" tbl="1" equation="1"/><hh:refList><hh:fontfaces itemCnt="7">${ff}</hh:fontfaces><hh:borderFills itemCnt="3">${bf(1,'NONE')}${bf(2,'SOLID')}${bf(3,'SOLID','#EEF2EA')}</hh:borderFills><hh:charProperties itemCnt="5">${cp(0,1125,0,0)}${cp(1,1125,1,1)}${cp(2,1688,1,1,18)}${cp(3,900,1,1)}${cp(4,150,0,0)}</hh:charProperties><hh:tabProperties itemCnt="1"><hh:tabPr id="0" autoTabLeft="0" autoTabRight="0"/></hh:tabProperties><hh:paraProperties itemCnt="13">${[
  pp(0,'LEFT',HX_BODY_LINE),pp(1,'CENTER',HX_TITLE_LINE,0,1012,true),pp(2,'RIGHT',100,0,0,true,'PERCENT'),
  pp(3,'RIGHT',HX_SIGN_LINE,0,0,true),pp(4,'LEFT',HX_BODY_LINE),pp(5,'CENTER',HX_BODY_LINE),
  pp(6,'CENTER',1080),pp(7,'LEFT',150),pp(8,'LEFT',150,450,450),pp(9,'RIGHT',HX_SIGN_LINE),pp(10,'CENTER',HX_BODY_LINE),pp(11,'LEFT',450,0,0,true),pp(12,'LEFT',700,0,0,true)
 ].join('')}</hh:paraProperties><hh:styles itemCnt="1"><hh:style id="0" type="PARA" name="바탕글" engName="Normal" paraPrIDRef="0" charPrIDRef="0" nextStyleIDRef="0" langID="1042" lockForm="0"/></hh:styles></hh:refList><hh:compatibleDocument targetProgram="HWP201X"><hh:layoutCompatibility/></hh:compatibleDocument><hh:docOption><hh:linkinfo path="" pageInherit="0" footnoteInherit="0"/></hh:docOption></hh:head>`;
}
function hxSection(B){
 let pid=1,tid=1;
 const P=(text,{al=0,cp=0}={})=>String(text==null?'':text).split('\n').map(t=>`<hp:p id="${pid++}" paraPrIDRef="${al}" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0"><hp:run charPrIDRef="${cp}">${t?`<hp:t>${xe(t)}</hp:t>`:'<hp:t/>'}</hp:run></hp:p>`).join('');

 const tbl=(rows,ws,al,approval=false)=>{ /* rows: [[{text,label,span,rs,skip}]] ws: 열 너비 */
  const rc=rows.length,cc=ws.length,my=approval?150:HX_CELL_Y;
  const hs=approval?[1800,2700]:rows.map(r=>Math.max(HX_BODY_LINE,...r.map(c=>String(c.text??'').split('\n').length*HX_BODY_LINE))+2*my+75);
  const trs=rows.map((r,ri)=>{let ci=0;return '<hp:tr>'+r.map(c=>{while(c._at!=null&&ci<c._at)ci++;const sp=c.span||1,w=ws.slice(ci,ci+sp).reduce((a,x)=>a+x,0),rs=c.rs||1;
   const x=`<hp:tc name="" header="0" hasMargin="1" protect="0" editable="0" dirty="0" borderFillIDRef="${c.label?3:2}"><hp:subList id="" textDirection="HORIZONTAL" lineWrap="BREAK" vertAlign="CENTER" linkListIDRef="0" linkListNextIDRef="0" textWidth="0" textHeight="0" hasTextRef="0" hasNumRef="0">${P(c.text,{al:approval?6:c.label||c.center?5:4,cp:approval?(c.label?3:4):c.label?1:0})}</hp:subList><hp:cellAddr colAddr="${ci}" rowAddr="${ri}"/><hp:cellSpan colSpan="${sp}" rowSpan="${rs}"/><hp:cellSz width="${w}" height="${hs.slice(ri,ri+rs).reduce((a,x)=>a+x,0)}"/><hp:cellMargin left="${HX_CELL_X}" right="${HX_CELL_X}" top="${my}" bottom="${my}"/></hp:tc>`;ci+=sp;return x}).join('')+'</hp:tr>'}).join('');
  const W=ws.reduce((a,x)=>a+x,0),H=hs.reduce((a,h)=>a+h,0);
  return `<hp:p id="${pid++}" paraPrIDRef="${al||0}" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0"><hp:run charPrIDRef="0"><hp:tbl id="${tid++}" zOrder="0" numberingType="TABLE" textWrap="TOP_AND_BOTTOM" textFlow="BOTH_SIDES" lock="0" dropcapstyle="None" pageBreak="CELL" repeatHeader="0" rowCnt="${rc}" colCnt="${cc}" cellSpacing="0" borderFillIDRef="2" noAdjust="0"><hp:sz width="${W}" widthRelTo="ABSOLUTE" height="${H}" heightRelTo="ABSOLUTE" protect="0"/><hp:pos treatAsChar="${approval?1:0}" affectLSpacing="${approval?1:0}" flowWithText="1" allowOverlap="0" holdAnchorAndSO="0" vertRelTo="PARA" horzRelTo="COLUMN" vertAlign="TOP" horzAlign="${approval?'RIGHT':'LEFT'}" vertOffset="0" horzOffset="0"/><hp:outMargin left="0" right="0" top="0" bottom="0"/><hp:inMargin left="${HX_CELL_X}" right="${HX_CELL_X}" top="${my}" bottom="${my}"/>${trs}</hp:tbl><hp:t/></hp:run></hp:p>`;
 };
 const body=B.map(b=>{
  if(b.t==='title')return P(b.text,{al:1,cp:2});
  if(b.t==='approval'){const n=b.labels.length,ws=[1950].concat(Array(n).fill(4950));
   return tbl([[{text:'결\n재',label:1,small:1,rs:2,h:1300}] .concat(b.labels.map(l=>({text:l,label:1}))),b.labels.map((l,i)=>({text:'',_at:i+1}))],ws,2,true)+P('\u00a0',{al:11,cp:4})}
  if(b.t==='sign')return P('\u00a0',{al:12,cp:4})+P(b.date,{al:3})+P(`작성자  ${b.name||'            '}  (서명)`,{al:9});
  if(b.t==='center')return P(b.text,{al:10,cp:b.bold?1:0});
  if(b.t==='gap'||b.t==='line')return P('');
  if(b.t==='p')return P(b.text,{cp:b.bold?1:0});
  if(b.t==='table'){const cols=Math.max(...b.rows.map(r=>r.reduce((n,c)=>n+(c.span||1),0)));
   const tw=b.w&&b.w.length===cols?b.w.reduce((a,x)=>a+x,0):cols;const ws=(b.w&&b.w.length===cols?b.w:Array(cols).fill(1)).map(x=>Math.floor(HX_BODY_W*x/tw));
   return tbl(b.rows.map(r=>r.map(c=>({text:c.text,label:c.label||c.q,span:c.span,center:c.opt}))),ws,8)}
  return '';}).join('');
 // Match Hancom's native section-control structure; abbreviated secPr packets can
 // fall back to Hancom's default guides even when the stored margins are correct.
 const sec=`<hp:p id="3121190098" paraPrIDRef="7" styleIDRef="0" pageBreak="0" columnBreak="0" merged="0"><hp:run charPrIDRef="4"><hp:secPr id="" textDirection="HORIZONTAL" spaceColumns="1134" tabStop="8000" tabStopVal="4000" tabStopUnit="HWPUNIT" outlineShapeIDRef="0" memoShapeIDRef="0" textVerticalWidthHead="0" masterPageCnt="0"><hp:grid lineGrid="0" charGrid="0" wonggojiFormat="0"/><hp:startNum pageStartsOn="BOTH" page="0" pic="0" tbl="0" equation="0"/><hp:visibility hideFirstHeader="0" hideFirstFooter="0" hideFirstMasterPage="0" border="SHOW_ALL" fill="SHOW_ALL" hideFirstPageNum="0" hideFirstEmptyLine="0" showLineNumber="0"/><hp:lineNumberShape restartType="0" countBy="0" distance="0" startNumber="0"/><hp:pagePr landscape="WIDELY" width="${HX_PAGE_W}" height="${HX_PAGE_H}" gutterType="LEFT_ONLY"><hp:margin header="0" footer="0" gutter="0" left="${HX_MARGIN}" right="${HX_MARGIN}" top="${HX_MARGIN}" bottom="${HX_MARGIN}"/></hp:pagePr><hp:footNotePr><hp:autoNumFormat type="DIGIT" userChar="" prefixChar="" suffixChar=")" supscript="0"/><hp:noteLine length="-1" type="SOLID" width="0.12 mm" color="#000000"/><hp:noteSpacing betweenNotes="283" belowLine="567" aboveLine="850"/><hp:numbering type="CONTINUOUS" newNum="1"/><hp:placement place="EACH_COLUMN" beneathText="0"/></hp:footNotePr><hp:endNotePr><hp:autoNumFormat type="DIGIT" userChar="" prefixChar="" suffixChar=")" supscript="0"/><hp:noteLine length="14692344" type="SOLID" width="0.12 mm" color="#000000"/><hp:noteSpacing betweenNotes="0" belowLine="567" aboveLine="850"/><hp:numbering type="CONTINUOUS" newNum="1"/><hp:placement place="END_OF_DOCUMENT" beneathText="0"/></hp:endNotePr><hp:pageBorderFill type="BOTH" borderFillIDRef="1" textBorder="PAPER" headerInside="0" footerInside="0" fillArea="PAPER"><hp:offset left="1417" right="1417" top="1417" bottom="1417"/></hp:pageBorderFill><hp:pageBorderFill type="EVEN" borderFillIDRef="1" textBorder="PAPER" headerInside="0" footerInside="0" fillArea="PAPER"><hp:offset left="1417" right="1417" top="1417" bottom="1417"/></hp:pageBorderFill><hp:pageBorderFill type="ODD" borderFillIDRef="1" textBorder="PAPER" headerInside="0" footerInside="0" fillArea="PAPER"><hp:offset left="1417" right="1417" top="1417" bottom="1417"/></hp:pageBorderFill></hp:secPr><hp:ctrl><hp:colPr id="" type="NEWSPAPER" layout="LEFT" colCount="1" sameSz="1" sameGap="0"/></hp:ctrl></hp:run><hp:run charPrIDRef="4"><hp:t/></hp:run><hp:linesegarray><hp:lineseg textpos="0" vertpos="0" vertsize="150" textheight="150" baseline="125" spacing="0" horzpos="0" horzsize="${HX_BODY_W}" flags="393216"/></hp:linesegarray></hp:p>`;
 return `<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><hs:sec ${HXNS}>${sec}${body}</hs:sec>`;
}
function hwpxEntries(B){return [
 ['mimetype','application/hwp+zip'],
 ['version.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><hv:HCFVersion xmlns:hv="http://www.hancom.co.kr/hwpml/2011/version" tagetApplication="WORDPROCESSOR" major="5" minor="1" micro="0" buildNumber="1" os="1" xmlVersion="1.4" application="Hancom Office Hangul" appVersion="11, 0, 0, 0"/>'],
 ['META-INF/container.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><ocf:container xmlns:ocf="urn:oasis:names:tc:opendocument:xmlns:container" xmlns:hpf="http://www.hancom.co.kr/schema/2011/hpf"><ocf:rootfiles><ocf:rootfile full-path="Contents/content.hpf" media-type="application/hwpml-package+xml"/></ocf:rootfiles></ocf:container>'],
 ['META-INF/manifest.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><odf:manifest xmlns:odf="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0"/>'],
 ['Contents/content.hpf','<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><opf:package xmlns:opf="http://www.idpf.org/2007/opf/" xmlns:hpf="http://www.hancom.co.kr/schema/2011/hpf" version="" unique-identifier="" id=""><opf:metadata><opf:title>'+xe(DOCN||'문서')+'</opf:title><opf:language>ko</opf:language></opf:metadata><opf:manifest><opf:item id="header" href="Contents/header.xml" media-type="application/xml"/><opf:item id="section0" href="Contents/section0.xml" media-type="application/xml"/><opf:item id="settings" href="settings.xml" media-type="application/xml"/></opf:manifest><opf:spine><opf:itemref idref="header" linear="yes"/><opf:itemref idref="section0" linear="yes"/></opf:spine></opf:package>'],
 ['Contents/header.xml',hxHeader()],
 ['Contents/section0.xml',hxSection(B)],
 ['settings.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes" ?><ha:HWPApplicationSetting xmlns:ha="http://www.hancom.co.kr/hwpml/2011/app" xmlns:config="urn:oasis:names:tc:opendocument:xmlns:config:1.0"><ha:CaretPosition listIDRef="0" paraIDRef="0" pos="0"/></ha:HWPApplicationSetting>']]}
function nativeHwp(title,headers,rows){DOCN=title;return zipStore(hwpxEntries([{t:'title',text:title},{t:'p',text:'교육용 예시 · 기관 제출용 원본이 아닙니다.'},{t:'table',w:headers.length===2?[1,3]:[],rows:[headers.map(text=>({text,label:1})),...rows.map(row=>row.map((text,i)=>({text,label:headers.length===2&&i===0})))]}]))}

function wRun(text,{bold,size}={}){
  const rpr=`<w:rPr><w:rFonts w:ascii="맑은 고딕" w:eastAsia="맑은 고딕" w:hAnsi="맑은 고딕"/>${bold?"<w:b/>":""}${size?`<w:sz w:val="${size}"/><w:szCs w:val="${size}"/>`:""}</w:rPr>`;
  return String(text).split("\n").map((t,i)=>`${i?"<w:r><w:br/></w:r>":""}<w:r>${rpr}<w:t xml:space="preserve">${xe(t)}</w:t></w:r>`).join("");
}
function wP(text,{bold,size,align,indent,spacing,pad}={}){
  return `<w:p><w:pPr>${pad?`<w:spacing w:before="${pad}" w:after="${pad}"/>`:spacing!==undefined?`<w:spacing w:after="${spacing}"/>`:""}${align?`<w:jc w:val="${align}"/>`:""}${indent?`<w:ind w:left="${indent*220}"/>`:""}</w:pPr>${wRun(text,{bold,size})}</w:p>`;
}
function blocksDocx(B){
  return B.map(b=>{
    if(b.t==="title") return wP(b.text,{bold:1,size:34,align:"center",spacing:200});
    if(b.t==="approval") return apprDocx(b.labels);
    if(b.t==="sign") return wP(b.date,{align:"right",spacing:60})+wP(`작성자  ${b.name||"            "}  (서명)`,{align:"right",spacing:0});
    if(b.t==="center") return wP(b.text,{bold:b.bold,size:b.size||22,align:"center"});
    if(b.t==="line") return `<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="1" w:color="333333"/></w:pBdr></w:pPr></w:p>`;
    if(b.t==="gap") return `<w:p/>`;
    if(b.t==="p") return wP(b.text,{bold:b.bold,size:22,indent:b.indent});
    if(b.t==="table"){
      const cols=Math.max(...b.rows.map(r=>r.reduce((n,c)=>n+(c.span||1),0)));
      const W=9000, cw=Math.floor(W/cols), WS=b.w&&b.w.length===cols?(()=>{ const t=b.w.reduce((a,x)=>a+x,0); return b.w.map(x=>Math.floor(W*x/t)); })():null;
      const grid=`<w:tblGrid>${(WS||Array(cols).fill(cw)).map(x=>`<w:gridCol w:w="${x}"/>`).join("")}</w:tblGrid>`;
      const bd=`<w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(s=>`<w:${s} w:val="single" w:sz="6" w:space="0" w:color="555555"/>`).join("")}</w:tblBorders>`;
      return `<w:tbl><w:tblPr><w:tblW w:w="${W}" w:type="dxa"/>${bd}<w:tblLayout w:type="fixed"/></w:tblPr>${grid}${b.rows.map(r=>`<w:tr>${r.map((c,ci)=>`<w:tc><w:tcPr><w:tcW w:w="${WS&&!c.span?WS[ci]:cw*(c.span||1)}" w:type="dxa"/>${c.span?`<w:gridSpan w:val="${c.span}"/>`:""}${c.label?`<w:shd w:val="clear" w:color="auto" w:fill="EEF2EA"/><w:vAlign w:val="center"/>`:""}${c.q?`<w:shd w:val="clear" w:color="auto" w:fill="E6F4EE"/>`:""}${c.opt?`<w:vAlign w:val="center"/>`:""}</w:tcPr>${wP(c.text||"",{bold:c.label||c.q,size:c.q?26:c.opt?22:20,align:(c.label||c.opt)?"center":undefined,spacing:0,pad:c.q?100:c.opt?80:c.tall?110:0})}</w:tc>`).join("")}</w:tr>`).join("")}</w:tbl><w:p/>`;
    }
    return "";
  }).join("");
}
function docxFiles(bodyXml){
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${bodyXml}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="851" w:footer="992" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  return {
    "[Content_Types].xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`,
    "_rels/.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`,
    "word/_rels/document.xml.rels":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "word/styles.xml":`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="맑은 고딕" w:eastAsia="맑은 고딕" w:hAnsi="맑은 고딕"/><w:sz w:val="22"/><w:lang w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`,
    "word/document.xml":doc };
}
function nativeWord(title,headers,rows){const table={t:'table',w:headers.length===2?[1,3]:[],rows:[headers.map(text=>({text,label:1})),...rows.map(row=>row.map((text,i)=>({text,label:headers.length===2&&i===0})))]};return zipStore(Object.entries(docxFiles(blocksDocx([{t:'title',text:title},{t:'p',text:'교육용 예시 · 기관 제출용 원본이 아닙니다.'},table]))));}
