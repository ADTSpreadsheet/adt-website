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
form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);if(!data.getAll('services').length&&!String(data.get('other_services')||'').trim()){alert('กรุณาเลือกบริการอย่างน้อยหนึ่งรายการ');return;}const summary=$('summary');summary.replaceChildren();const rows=[['ผู้ติดต่อ',data.get('name')],['ประเภทโครงการ',data.get('type')],['สถานที่',[data.get('subdistrict'),data.get('district'),data.get('province')].filter(Boolean).join(' / ')],['พื้นที่กว้าง × ยาว',footprint()===null?'ยังไม่ระบุ':footprint().toLocaleString('th-TH')+' ตร.ม.'],['พื้นที่รวมทุกชั้น',data.get('area')?data.get('area')+' ตร.ม.':'รอตรวจสอบ'],['ความสูง',data.get('height')?data.get('height')+' ม.':'รอตรวจสอบ'],['อีเมลรับใบเสนอราคา',data.get('email')]];for(const [key,value] of rows){const p=document.createElement('p');p.textContent=key+': '+value;summary.append(p);}const selected=data.getAll('services');const heading=document.createElement('h3');heading.textContent='ขอบเขตบริการที่ต้องการ';summary.append(heading);for(const [title,en,items] of serviceGroups){const chosen=items.filter(i=>selected.includes(i));if(!chosen.length)continue;const h=document.createElement('h4');h.textContent=title;summary.append(h);const ul=document.createElement('ul');for(const item of chosen){const li=document.createElement('li');li.textContent=item;ul.append(li);}summary.append(ul);}if(String(data.get('other_services')||'').trim()){const p=document.createElement('p');p.textContent='บริการเพิ่มเติม: '+data.get('other_services');summary.append(p);}const docs=['แบบคำขอและเอกสารเจ้าของโครงการ','เอกสารสิทธิ์ที่ดิน','แผนผังบริเวณและแบบสถาปัตยกรรม','แบบโครงสร้างและรายการคำนวณตามเกณฑ์','แบบระบบประกอบอาคารตามความจำเป็น','เอกสารผู้ประกอบวิชาชีพตามที่กฎหมายกำหนด'];if(data.get('type')==='โรงงาน')docs.push('ตรวจสอบข้อกำหนดเฉพาะกิจการโรงงาน');if(data.get('operation')!=='ก่อสร้างใหม่')docs.push('ตรวจสอบแบบและเอกสารอนุญาตอาคารเดิม รวมถึงประเภทคำขอที่เหมาะสม');$('checklist').replaceChildren();for(const doc of docs){const li=document.createElement('li');li.textContent=doc;$('checklist').append(li);}$('result').hidden=false;form.hidden=true;$('result').focus();$('result').scrollIntoView({behavior:'smooth'});});$('edit').addEventListener('click',()=>{$('result').hidden=true;form.hidden=false;form.scrollIntoView({behavior:'smooth'});});
