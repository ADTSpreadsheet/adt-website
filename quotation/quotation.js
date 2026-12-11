'use strict';
const $=id=>document.getElementById(id);
const form=$('quotation');
const serviceGroups = [
  [
    "งานออกแบบและจัดทำแบบก่อสร้าง",
    "Construction Drawings",
    [
      "แบบสถาปัตยกรรม",
      "แบบโครงสร้าง",
      "แบบระบบไฟฟ้า",
      "แบบระบบประปาและสุขาภิบาล",
      "แบบระบบเครื่องกลและปรับอากาศ",
      "แบบระบบป้องกันอัคคีภัย",
      "แบบงานโยธาและระบบระบายน้ำ"
    ]
  ],
  [
    "งานออกแบบและจัดทำรายการคำนวณ",
    "Engineering Design & Calculation Report",
    [
      "รายการคำนวณออกแบบโครงสร้างอาคาร",
      "รายการคำนวณออกแบบฐานรากและเสาเข็ม",
      "รายการคำนวณออกแบบโครงสร้างเหล็ก",
      "รายการคำนวณออกแบบระบบไฟฟ้า",
      "รายการคำนวณออกแบบระบบประปาและสุขาภิบาล",
      "รายการคำนวณออกแบบระบบเครื่องกล",
      "รายการคำนวณออกแบบระบบป้องกันอัคคีภัย"
    ]
  ],
  [
    "งานประมาณราคาก่อสร้าง",
    "Cost Estimation & BOQ",
    [
      "จัดทำบัญชีแสดงปริมาณงานและราคา (BOQ)",
      "ถอดปริมาณวัสดุก่อสร้าง (Quantity Takeoff)",
      "ประมาณราคาค่าวัสดุและค่าแรง",
      "จัดทำรายการประกอบแบบก่อสร้าง (Specification)"
    ]
  ],
  [
    "งานเอกสารรับรองและขออนุญาตก่อสร้าง",
    "Professional Certification & Building Permit",
    [
      "ลงนามรับรองแบบสถาปัตยกรรม",
      "ลงนามรับรองแบบโครงสร้างและรายการคำนวณ",
      "ลงนามรับรองแบบและรายการคำนวณงานระบบ",
      "จัดทำเอกสารรับรอง น.2",
      "จัดทำเอกสารรับรอง น.4",
      "จัดเตรียมแบบคำขออนุญาตก่อสร้าง (ข.1)",
      "จัดเตรียมชุดเอกสารประกอบการยื่นขออนุญาต",
      "ประสานงานยื่นขออนุญาตก่อสร้าง"
    ]
  ],
  [
    "งานบริการวิศวกรรมเพิ่มเติม",
    "Additional Engineering Services",
    [
      "สำรวจพื้นที่ก่อสร้าง",
      "ตรวจสอบและประเมินสภาพโครงสร้างเดิม",
      "ออกแบบเสริมกำลังโครงสร้าง",
      "จัดทำแบบ Shop Drawing",
      "จัดทำแบบ As-Built Drawing",
      "ควบคุมงานก่อสร้าง",
      "ให้คำปรึกษาทางวิศวกรรม"
    ]
  ]
];
function checks(id,name,items){for(const item of items){const label=document.createElement('label');label.className='check';const input=document.createElement('input');input.type='checkbox';input.name=name;input.value=item;label.append(input,document.createTextNode(item));$(id).append(label);}}
function renderServices(){
 const root=$('services');
 for(const [title,en,items] of serviceGroups){
  const group=document.createElement('fieldset');group.className='service-group';
  const legend=document.createElement('legend');legend.textContent=title;group.append(legend);
  const sub=document.createElement('small');sub.textContent=en;group.append(sub);
  const label=document.createElement('label');label.className='check select-all';
  const all=document.createElement('input');all.type='checkbox';label.append(all,document.createTextNode('เลือกทั้งหมดในหมวดนี้'));group.append(label);
  const grid=document.createElement('div');grid.className='checks';group.append(grid);
  const inputs=items.map(item=>{const l=document.createElement('label');l.className='check';const i=document.createElement('input');i.type='checkbox';i.name='services';i.value=item;l.append(i,document.createTextNode(item));grid.append(l);return i;});
  function refresh(){const n=inputs.filter(i=>i.checked).length;all.checked=n===inputs.length;all.indeterminate=n>0&&n<inputs.length;$('serviceCount').textContent='เลือกแล้ว '+root.querySelectorAll('input[name="services"]:checked').length+' รายการ';}
  all.addEventListener('change',()=>{inputs.forEach(i=>i.checked=all.checked);refresh();});inputs.forEach(i=>i.addEventListener('change',refresh));root.append(group);
 }
}
renderServices();checks('documents','documents',['เอกสารสิทธิ์ที่ดิน','แบบร่าง / แบบสถาปัตยกรรม','ผลสำรวจดิน','ผลสำรวจพื้นที่']);
$('customer').addEventListener('change',()=>{const yes=$('customer').value==='นิติบุคคล';$('companyWrap').hidden=!yes;$('company').required=yes;$('company').disabled=!yes;});$('company').disabled=true;
function dynamic(){const type=$('type').value;const box=$('dynamic');box.replaceChildren();let fields=[];if(['โรงงาน','โกดังสินค้า','โดมอเนกประสงค์'].includes(type)){fields=[['span','ระยะช่วงเสา (ม.)'],['eave','ความสูงชายคา (ม.)'],['floor_load','น้ำหนักบรรทุกพื้น (กก./ตร.ม.)'],['roof','รูปแบบหลังคา'],['crane','เครน / ขนาดเครน'],['mezzanine','ชั้นลอย / พื้นที่'],['machine','เครื่องจักร / น้ำหนักพิเศษ'],['solar','Solar Cell บนหลังคา']];}else if(['บ้านพักอาศัย','อาคารพาณิชย์','อาคารสำนักงาน','อาคารสาธารณะ'].includes(type)){fields=[['occupants','จำนวนผู้ใช้อาคาร / ห้อง'],['basement','ชั้นใต้ดิน'],['lift','ลิฟต์'],['parking','ที่จอดรถ'],['roof_use','การใช้งานดาดฟ้า']];}else if(type){fields=[['special','รายละเอียดโครงสร้าง / สภาพเดิม']];}for(const [name,title] of fields){const label=document.createElement('label');label.textContent=title;const input=document.createElement('input');input.name=name;input.placeholder='ระบุ หรือ ยังไม่ทราบ';label.append(input);box.append(label);}}
$('type').addEventListener('change',dynamic);
function footprint(){const w=Number($('width').value),l=Number($('length').value);return w>0&&l>0?w*l:null;}
function updateArea(){$('footprint').textContent='พื้นที่กว้าง × ยาว: '+(footprint()===null?'ยังไม่ระบุ':footprint().toLocaleString('th-TH',{maximumFractionDigits:2})+' ตร.ม.');}
$('width').addEventListener('input',updateArea);$('length').addEventListener('input',updateArea);
const QUOTATION_API='https://adt-website-api.onrender.com/api/quotation/request';
let submitting=false, submitted=false;
const submitButton=form.querySelector('button[type="submit"],input[type="submit"]');
function buttonText(text){if(!submitButton)return;if(submitButton.tagName==='INPUT')submitButton.value=text;else submitButton.textContent=text;}
buttonText('ส่งคำขอใบเสนอราคา');
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(submitting||submitted||!readyToSubmit())return;
 if(!field('acknowledged')?.checked){alert('กรุณายืนยันการรับทราบเงื่อนไข');return;}
 const data=collectData();
 if(!data.getAll('services').length&&!String(data.get('other_services')||'').trim()){alert('กรุณาเลือกบริการอย่างน้อยหนึ่งรายการ');return;}
 const payload=Object.create(null);
 for(const [k,v] of data){if(typeof v==='string'&&k!=='attachments')payload[k]=v;}
 for(const k of ['services','documents'])payload[k]=data.getAll(k).filter(v=>typeof v==='string');
 for(const k of ['acknowledged','size_unknown','deadline_unknown','no_extra'])payload[k]=Boolean(field(k)?.checked);
 const body=new FormData();body.append('data',JSON.stringify(payload));
 for(const f of attachments)body.append('attachments',f,f.name);
 submitting=true;const disabled=[];
 for(const el of [...form.querySelectorAll('input,select,textarea,button'),$('clearDraft')])if(el&&!el.disabled){disabled.push(el);el.disabled=true;}
 buttonText('กำลังส่งคำขอ กรุณารอสักครู่…');
 let result;
 try{
  const response=await fetch(QUOTATION_API,{method:'POST',body});
  result=await response.json();
  if(!response.ok||result.ok!==true||!result.requestId){alert(result.message||'ไม่สามารถยืนยันการส่งคำขอได้ กรุณาติดต่อบริษัทก่อนส่งซ้ำ');return;}
  submitted=true;
  try{sessionStorage.removeItem(key);}catch(e){}
 }catch(e){alert('ไม่สามารถยืนยันผลการส่งได้ กรุณาติดต่อบริษัทก่อนส่งซ้ำ ข้อมูลเดิมยังอยู่ในหน้านี้');return;}
 finally{submitting=false;for(const el of disabled)el.disabled=false;buttonText(submitted?'ส่งคำขอแล้ว':'ส่งคำขอใบเสนอราคา');if(submitButton)submitButton.disabled=submitted;}
 const summary=$('summary');summary.replaceChildren();const notice=document.createElement('p');notice.textContent='ระบบรับคำขอแล้ว บริษัทจะจัดส่งใบเสนอราคาทางอีเมลภายใน 3 วันทำการ';summary.append(notice);const rows=[['เลขอ้างอิงคำขอ',result.requestId],['ผู้ติดต่อ',data.get('name')],['ประเภทโครงการ',data.get('type')],['สถานที่',[data.get('subdistrict'),data.get('district'),data.get('province')].filter(Boolean).join(' / ')],['พื้นที่กว้าง × ยาว',footprint()===null?'ยังไม่ระบุ':footprint().toLocaleString('th-TH')+' ตร.ม.'],['พื้นที่รวมทุกชั้น',data.get('area')?data.get('area')+' ตร.ม.':'รอตรวจสอบ'],['ความสูง',data.get('height')?data.get('height')+' ม.':'รอตรวจสอบ'],['อีเมลรับใบเสนอราคา',data.get('email')]];for(const [key,value] of rows){const p=document.createElement('p');p.textContent=key+': '+value;summary.append(p);}const selected=data.getAll('services');const heading=document.createElement('h3');heading.textContent='ขอบเขตบริการที่ต้องการ';summary.append(heading);for(const [title,en,items] of serviceGroups){const chosen=items.filter(i=>selected.includes(i));if(!chosen.length)continue;const h=document.createElement('h4');h.textContent=title;summary.append(h);const ul=document.createElement('ul');for(const item of chosen){const li=document.createElement('li');li.textContent=item;ul.append(li);}summary.append(ul);}if(String(data.get('other_services')||'').trim()){const p=document.createElement('p');p.textContent='บริการเพิ่มเติม: '+data.get('other_services');summary.append(p);}const ah=document.createElement('h3');ah.textContent='ไฟล์แนบที่ส่งพร้อมคำขอ';summary.append(ah);for(const f of attachments){const p=document.createElement('p');p.textContent=f.name+' — '+formatBytes(f.size);summary.append(p);}if(!attachments.length){const p=document.createElement('p');p.textContent='ไม่มีไฟล์แนบ';summary.append(p);}const docs=['แบบคำขอและเอกสารเจ้าของโครงการ','เอกสารสิทธิ์ที่ดิน','แผนผังบริเวณและแบบสถาปัตยกรรม','แบบโครงสร้างและรายการคำนวณตามเกณฑ์','แบบระบบประกอบอาคารตามความจำเป็น','เอกสารผู้ประกอบวิชาชีพตามที่กฎหมายกำหนด'];if(data.get('type')==='โรงงาน')docs.push('ตรวจสอบข้อกำหนดเฉพาะกิจการโรงงาน');if(data.get('operation')!=='ก่อสร้างใหม่')docs.push('ตรวจสอบแบบและเอกสารอนุญาตอาคารเดิม รวมถึงประเภทคำขอที่เหมาะสม');$('checklist').replaceChildren();for(const doc of docs){const li=document.createElement('li');li.textContent=doc;$('checklist').append(li);}$('result').hidden=false;$('layout').hidden=true;form.hidden=true;$('result').focus();$('result').scrollIntoView({behavior:'smooth'});
 $('edit').hidden=true;
});
$('edit').addEventListener('click',()=>{if(submitted)return;$('result').hidden=true;$('layout').hidden=false;form.hidden=false;form.scrollIntoView({behavior:'smooth'});});


/* ADT V1.5 — section confirmation and email integration */
const sections=Array.from(form.querySelectorAll(':scope > section')).slice(0,6);
const weights=[15,15,30,25,10,5];
const titles=['ข้อมูลผู้ติดต่อ','ประเภทโครงการ','รายละเอียดโครงการ','ขอบเขตบริการ','ความพร้อมโครงการ','ข้อมูลเพิ่มเติม'];
const saved=Array(6).fill(false), touched=Array(6).fill(false);
const key='adt-quotation-v13';
const attachments=[];
const MAX_BYTES=20000000;
const allowedExt=new Set('jpg jpeg png webp heic pdf dwg dxf skp docx xlsx txt'.split(' '));
const controls=s=>Array.from(s.querySelectorAll('input,select,textarea'));
const field=n=>form.elements.namedItem(n);
const val=n=>String(field(n)?.value||'').trim();
const tick=n=>Boolean(field(n)?.checked);
const positive=n=>Number(val(n))>0;
const selected=()=>form.querySelectorAll('input[name="services"]:checked').length;
function sizeKnown(){return positive('area')||(positive('width')&&positive('length'));}
function issues(i){
 const a=[];
 for(const el of controls(sections[i])){
  if(el.closest('[hidden]'))continue;
  if(!el.validity.valid || (el.required&&!String(el.value).trim()))a.push(el.closest('label')?.childNodes[0]?.textContent.trim()||el.name);
 }
 if(i===0&&!/^\+?[\d\s()-]{8,20}$/.test(val('phone')))a.push('เบอร์โทรศัพท์');
 if(i===2&&!sizeKnown()&&!tick('size_unknown'))a.push('พื้นที่รวม หรือความกว้างและความยาว (หรือระบุว่ายังไม่ทราบ)');
 if(i===3&&!selected()&&!val('other_services'))a.push('เลือกบริการอย่างน้อยหนึ่งรายการ');
 if(i===4&&!val('deadline')&&!tick('deadline_unknown'))a.push('วันที่ต้องการรับแบบ หรือยังไม่กำหนด');
 if(i===5&&tick('no_extra')&&(attachments.length||val('document_url')||val('notes')))a.push('ยกเลิกตัวเลือกไม่มีข้อมูลเพิ่มเติม');
 if(i===5&&!attachments.length&&!val('document_url')&&!val('notes')&&!tick('no_extra'))a.push('รายละเอียดเพิ่มเติม หรือเลือกไม่มีข้อมูลเพิ่มเติม');
 return [...new Set(a)];
}
function lock(i,on){for(const el of controls(sections[i]))el.disabled=on||(el.id==='company'&&$('customer').value!=='นิติบุคคล');if(i===5){$('chooseFiles').disabled=on;renderAttachments();}}
function collectData(){const locked=Array.from(form.querySelectorAll(':disabled'));for(const el of locked)if(el.id!=='company'||!$('companyWrap').hidden)el.disabled=false;const d=new FormData(form);for(const f of attachments)d.append('attachments',f,f.name);for(const el of locked)el.disabled=true;return d;}
function snapshot(){return Array.from(form.querySelectorAll('input[name],select[name],textarea[name]')).filter(e=>e.name!=='acknowledged'&&e.type!=='file').map(e=>({n:e.name,v:e.value,c:e.type==='checkbox'?e.checked:null}));}
function persist(){try{sessionStorage.setItem(key,JSON.stringify({fields:snapshot(),saved,touched,hadAttachments:attachments.length>0}));$('storageStatus').textContent='บันทึกแบบร่างในแท็บนี้แล้ว — ยังไม่ส่งข้อมูลไป ADT';}catch(e){$('storageStatus').textContent='เบราว์เซอร์ไม่อนุญาตให้เก็บแบบร่าง ข้อมูลอยู่ในหน้านี้เท่านั้น';}}
function refreshServices(){for(const g of $('services').querySelectorAll('fieldset')){const a=[...g.querySelectorAll('input[name="services"]')],all=g.querySelector('.select-all input');const n=a.filter(x=>x.checked).length;all.checked=n===a.length;all.indeterminate=n>0&&n<a.length;}$('serviceCount').textContent='เลือกแล้ว '+selected()+' รายการ';}
function restore(){try{const d=JSON.parse(sessionStorage.getItem(key)||'null');if(!d||!Array.isArray(d.fields))return;for(const n of ['customer','type']){const x=d.fields.find(f=>f.n===n);if(x)field(n).value=x.v;} $('customer').dispatchEvent(new Event('change'));dynamic();for(const e of form.querySelectorAll('input[name],select[name],textarea[name]')){if(e.type==='file')continue;const x=d.fields.find(f=>f.n===e.name&&(e.type!=='checkbox'||f.v===e.value));if(x){if(e.type==='checkbox')e.checked=Boolean(x.c);else e.value=x.v;}}for(let i=0;i<6;i++){saved[i]=Boolean(d.saved?.[i])&&!issues(i).length;touched[i]=Boolean(d.touched?.[i]);lock(i,saved[i]);}if(d.hadAttachments){saved[5]=false;touched[5]=true;lock(5,false);$('attachmentMessage').textContent='ไฟล์เดิมไม่ได้เก็บข้ามการรีเฟรช กรุณาเลือกไฟล์อีกครั้ง';}refreshServices();updateArea();}catch(e){/* invalid or unavailable storage */}}
function colorFor(n){return n<25?'#dc2626':n<50?'#ea580c':n<75?'#ca8a04':n<100?'#84a61b':'#16a34a';}
const rows=[];
sections.forEach((s,i)=>{s.id='section-'+(i+1);const bar=document.createElement('div');bar.className='section-actions';const status=document.createElement('span');status.className='section-status';const b=document.createElement('button');b.type='button';bar.append(status,b);s.append(bar);const row=document.createElement('div');row.className='group-row';const link=document.createElement('a');link.href='#'+s.id;link.textContent=titles[i];const points=document.createElement('span');const track=document.createElement('div');track.className='progress-track';const fill=document.createElement('div');track.append(fill);row.append(link,points,track);$('groupProgress').append(row);rows.push({status,b,points,fill});b.addEventListener('click',()=>{if(saved[i]){saved[i]=false;touched[i]=true;lock(i,false);}else{const errors=issues(i);if(errors.length){touched[i]=true;status.textContent='กรุณาตรวจสอบ: '+errors.join(' / ');status.classList.add('invalid');const bad=controls(s).find(e=>!e.disabled&&!e.validity.valid);if(bad)bad.reportValidity();return;}saved[i]=true;lock(i,true);}persist();refresh();});});
function refresh(){const score=weights.reduce((n,w,i)=>n+(saved[i]?w:0),0);const color=colorFor(score);$('readinessPanel').style.setProperty('--status-color',color);$('percent').textContent=score+'%';$('ringFill').style.strokeDasharray=score+' 100';$('totalBar').style.width=score+'%';$('readinessStatus').textContent=score===100?(sizeKnown()?'ข้อมูลครบตามเกณฑ์เบื้องต้น':'ยืนยันครบ — ยังต้องสอบถามขนาดอาคาร'):score===0?'ยังไม่มีหมวดที่บันทึก':score<25?'ข้อมูลยังไม่เพียงพอ':score<50?'เริ่มบันทึกข้อมูลแล้ว':score<75?'กรุณาเพิ่มเติมข้อมูล':'ข้อมูลใกล้ครบถ้วน';rows.forEach((r,i)=>{r.status.classList.toggle('invalid',false);r.status.textContent=saved[i]?'✓ บันทึกแล้ว':touched[i]?'กำลังกรอก / รอยืนยัน':'ยังไม่บันทึก';r.b.textContent=saved[i]?'แก้ไขข้อมูล':'บันทึกข้อมูลหมวดนี้';r.b.classList.toggle('secondary',saved[i]);r.points.textContent=(saved[i]?weights[i]:0)+'/'+weights[i];r.fill.style.width=saved[i]?'100%':'0%';sections[i].classList.toggle('is-saved',saved[i]);});const missing=titles.filter((_,i)=>!saved[i]);$('missing').textContent=(missing.length?'ยังไม่ยืนยัน: '+missing.join(' / '):'ยืนยันครบทั้ง 6 หมวด')+(!sizeKnown()?' • ยังขาดขนาดอาคารสำหรับประเมินราคา':'');}
function readyToSubmit(){const i=saved.findIndex((v,k)=>!v||issues(k).length);if(i!==-1){alert('กรุณาตรวจสอบและบันทึกหมวด: '+titles[i]);sections[i].scrollIntoView({behavior:'smooth'});return false;}return true;}
function changed(e){const i=sections.findIndex(s=>s.contains(e.target));if(i<0)return;touched[i]=true;if(e.target.id==='type'){saved[2]=false;lock(2,false);touched[2]=true;}persist();refresh();}
form.addEventListener('input',changed);form.addEventListener('change',changed);
$('clearDraft').addEventListener('click',()=>{if(!confirm('ล้างข้อมูลแบบร่างทั้งหมดหรือไม่?'))return;try{sessionStorage.removeItem(key);}catch(e){}for(let i=0;i<6;i++){saved[i]=false;touched[i]=false;lock(i,false);}attachments.length=0;renderAttachments();$('attachmentMessage').textContent='';form.reset();$('customer').dispatchEvent(new Event('change'));dynamic();refreshServices();updateArea();refresh();$('storageStatus').textContent='ล้างแบบร่างแล้ว';});
function formatBytes(n){return n>=1000000?(n/1000000).toFixed(2)+' MB':(n/1000).toFixed(1)+' KB';}
let previewUrls=[];
function renderAttachments(){
 for(const url of previewUrls)URL.revokeObjectURL(url);previewUrls=[];
 const root=$('attachmentList');root.replaceChildren();
 attachments.forEach((f,i)=>{const row=document.createElement('div');row.className='attachment-row';if(/\.(jpg|jpeg|png|webp)$/i.test(f.name)){const img=document.createElement('img');const url=URL.createObjectURL(f);previewUrls.push(url);img.src=url;img.alt='ภาพตัวอย่าง';row.append(img);}const info=document.createElement('div');info.className='attachment-info';const name=document.createElement('strong');name.textContent=f.name;const size=document.createElement('small');size.textContent=formatBytes(f.size)+' • พร้อมแนบ';info.append(name,size);const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent='ลบ';b.disabled=saved[5];b.addEventListener('click',()=>{if(saved[5])return;attachments.splice(i,1);attachmentChanged();});row.append(info,b);root.append(row);});
 const total=attachments.reduce((n,f)=>n+f.size,0);$('attachmentTotal').textContent=attachments.length+'/10 ไฟล์ • '+formatBytes(total)+' / 20 MB';$('attachmentProgress').value=total;
}
function attachmentChanged(){touched[5]=true;if(attachments.length)field('no_extra').checked=false;renderAttachments();persist();refresh();}
function addFiles(files){if(saved[5]||submitting||submitted)return;const errors=[];for(const f of files){const ext=f.name.split('.').pop().toLowerCase();if(!allowedExt.has(ext)||!f.size){errors.push('ไม่รองรับไฟล์: '+f.name);continue;}if(attachments.some(x=>x.name===f.name&&x.size===f.size&&x.lastModified===f.lastModified)){errors.push('ไฟล์ซ้ำ: '+f.name);continue;}if(attachments.length>=10||attachments.reduce((n,x)=>n+x.size,0)+f.size>MAX_BYTES){errors.push('เกินจำนวนหรือขนาดที่กำหนด: '+f.name);continue;}attachments.push(f);}$('attachmentMessage').textContent=errors.join('\n');attachmentChanged();}
$('chooseFiles').addEventListener('click',()=>{if(!saved[5])$('attachmentInput').click();});
$('attachmentInput').addEventListener('change',e=>{addFiles(e.target.files);e.target.value='';});
const zone=$('dropZone');zone.addEventListener('dragover',e=>{e.preventDefault();if(!saved[5])zone.classList.add('dragging');});zone.addEventListener('dragleave',()=>zone.classList.remove('dragging'));zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('dragging');addFiles(e.dataTransfer.files);});
restore();renderAttachments();refresh();
