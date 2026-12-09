const P=[
{id:1,n:'เสื้อเชิ้ตลินินโอเวอร์ไซซ์',c:'เสื้อ',p:890,o:1190,e:'👚',g:['#f6d9c8','#e9a98c'],t:'ขายดี'},
{id:2,n:'เสื้อยืดครอปพิมพ์ลาย',c:'เสื้อ',p:390,e:'👕',g:['#d6e4f5','#8fb2dc']},
{id:3,n:'เดรสผ้าไหมสีแดงเบอร์กันดี',c:'เดรส',p:2490,o:2990,e:'👗',g:['#e8b4bd','#b8324a'],t:'ใหม่'},
{id:4,n:'เดรสยาวลายดอกไม้',c:'เดรส',p:1590,e:'👗',g:['#f7e3ee','#d99cc0']},
{id:5,n:'กางเกงขากว้างเอวสูง',c:'กางเกง',p:1190,e:'👖',g:['#d8d2c4','#a79c82']},
{id:6,n:'กระโปรงพลีทมิดิ',c:'กระโปรง',p:990,o:1290,e:'🩱',g:['#cfe3d6','#7fb496'],t:'ลด'},
{id:7,n:'โค้ทขนสัตว์เทียมสีเบจ',c:'เสื้อคลุม',p:3290,e:'🧥',g:['#efe2cf','#c9a97b']},
{id:8,n:'เบลเซอร์ทรงตรงสีดำ',c:'เสื้อคลุม',p:2190,e:'🧥',g:['#5b5557','#1d1a1a'],t:'ขายดี'},
{id:9,n:'กระเป๋าหนังทรงสี่เหลี่ยม',c:'เครื่องประดับ',p:1890,e:'👜',g:['#e3c7a8','#9b6a3c'],ns:1},
{id:10,n:'ผ้าพันคอไหมพิมพ์ลาย',c:'เครื่องประดับ',p:690,e:'🧣',g:['#f3d3a0','#e08a4b'],ns:1},
{id:11,n:'แว่นกันแดดทรงแคทอาย',c:'เครื่องประดับ',p:790,e:'🕶️',g:['#c9c3e6','#7a6fc0'],ns:1},
{id:12,n:'Cee Magazine · ฉบับพิเศษ',c:'นิตยสาร',p:259,e:'📖',g:['#f4c6c6','#c0394d'],ns:1,t:'ใหม่'},
{id:13,n:'Cee Magazine · Street Style',c:'นิตยสาร',p:219,e:'📰',g:['#cfd8e8','#64789e'],ns:1},
{id:14,n:'ชุดว่ายน้ำวันพีซสีขาว',c:'ชุดว่ายน้ำ',p:990,e:'👙',g:['#d4eef7','#4aa3c7'],s:'ร้อน',t:'ใหม่'},
{id:15,n:'บิกินี่ลายเขตร้อน',c:'ชุดว่ายน้ำ',p:790,o:990,e:'👙',g:['#ffe0b5','#f08a5d'],s:'ร้อน',t:'ลด'},
{id:16,n:'เสื้อกล้ามลินินสีครีม',c:'เสื้อ',p:450,e:'👚',g:['#f5ecd9','#d8c49a'],s:'ร้อน'},
{id:17,n:'กางเกงขาสั้นผ้าฝ้ายสีฟ้า',c:'กางเกง',p:590,e:'🩳',g:['#cde6f7','#6aa6d6'],s:'ร้อน'},
{id:18,n:'หมวกฟางปีกกว้าง',c:'หมวก',p:590,e:'👒',g:['#f4e3c1','#caa56a'],s:'ร้อน',ns:1},
{id:19,n:'รองเท้าแตะหนังเรียบ',c:'รองเท้า',p:790,e:'🩴',g:['#ecd9c6','#b5865c'],s:'ร้อน',ns:1},
{id:20,n:'เดรสสายเดี่ยวลายดอก',c:'เดรส',p:1290,e:'👗',g:['#ffd9e4','#e8788f'],s:'ร้อน'},
{id:21,n:'เสื้อกันฝนใสทรงโอเวอร์ไซซ์',c:'เสื้อคลุม',p:890,e:'☔',g:['#d7eef0','#79b9c0'],s:'ฝน',t:'ใหม่'},
{id:22,n:'รองเท้าบูทยางสีเหลือง',c:'รองเท้า',p:1290,e:'🥾',g:['#fff0a8','#e8b923'],s:'ฝน',ns:1},
{id:23,n:'ร่มพับสีดำ',c:'เครื่องประดับ',p:390,e:'☂️',g:['#c8c8d4','#4a4a5e'],s:'ฝน',ns:1},
{id:24,n:'กระเป๋ากันน้ำสะพายข้าง',c:'เครื่องประดับ',p:1190,e:'🎒',g:['#cfe0d6','#4f8a6b'],s:'ฝน',ns:1},
{id:25,n:'ชุดกีฬากันน้ำ',c:'ชุดกีฬา',p:1490,e:'🏃',g:['#d3dcf5','#5b72c9'],s:'ฝน'},
{id:26,n:'สเวตเตอร์ไหมพรมสีครีม',c:'เสื้อ',p:1190,e:'🧶',g:['#f6ead8','#d2b48c'],s:'หนาว',t:'ขายดี'},
{id:27,n:'โค้ทขนแกะยาว',c:'เสื้อคลุม',p:3890,e:'🧥',g:['#e4d5c3','#9c7a56'],s:'หนาว',t:'ใหม่'},
{id:28,n:'หมวกไหมพรมสีเทา',c:'หมวก',p:390,e:'🧢',g:['#dcdce4','#8a8aa0'],s:'หนาว',ns:1},
{id:29,n:'ถุงมือหนังซับขน',c:'เครื่องประดับ',p:890,e:'🧤',g:['#e0c9b5','#7a4f32'],s:'หนาว',ns:1},
{id:30,n:'ชุดนอนผ้าฟลีซ',c:'ชุดนอน',p:990,e:'🛌',g:['#e9dcf5','#a78bd0'],s:'หนาว'},
{id:31,n:'รองเท้าบูทหนังหุ้มข้อ',c:'รองเท้า',p:2590,o:2990,e:'👢',g:['#d9c3ad','#6b4426'],s:'หนาว',t:'ลด',ns:1},
{id:32,n:'ชุดวอร์มฟลีซ',c:'ชุดกีฬา',p:1590,e:'🏃',g:['#d5d9e0','#5c6475'],s:'หนาว'},
{id:33,n:'รองเท้าผ้าใบสีขาว',c:'รองเท้า',p:1890,e:'👟',g:['#f1f1f1','#b9b9c2'],s:'ทุกฤดู',ns:1},
{id:34,n:'ชุดนอนผ้าซาติน',c:'ชุดนอน',p:1290,e:'🛌',g:['#f5d8e0','#c47a93'],s:'ทุกฤดู'},
{id:35,n:'เลกกิ้งออกกำลังกาย',c:'ชุดกีฬา',p:690,e:'🏋️',g:['#d8d0f0','#7c6bc0'],s:'ทุกฤดู'},
{id:36,n:'ลิปสติกเนื้อแมทต์สีเบอร์กันดี',c:'เครื่องสำอาง',p:390,e:'💄',g:['#f3c9d2','#a3243f'],s:'ทุกฤดู',t:'ขายดี',ns:1},
{id:37,n:'ลิปบาล์มบำรุงริมฝีปาก SPF15',c:'เครื่องสำอาง',p:190,e:'💋',g:['#fde0e4','#e58a9b'],s:'หนาว',ns:1},
{id:38,n:'ครีมกันแดด SPF50+ PA++++',c:'เครื่องสำอาง',p:490,e:'🧴',g:['#fff3c4','#f2b632'],s:'ร้อน',t:'ใหม่',ns:1},
{id:39,n:'พาเลทอายแชโดว์โทนเอิร์ธ',c:'เครื่องสำอาง',p:890,o:1090,e:'🎨',g:['#e8d2bd','#9a6b4a'],s:'ทุกฤดู',t:'ลด',ns:1},
{id:40,n:'มาสคาร่ากันน้ำกันเหงื่อ',c:'เครื่องสำอาง',p:350,e:'👁️',g:['#d9d9de','#3b3b46'],s:'ฝน',ns:1},
{id:41,n:'ครีมบำรุงผิวหน้าเข้มข้น',c:'เครื่องสำอาง',p:990,e:'✨',g:['#f1ecf8','#b9a3d9'],s:'หนาว',ns:1},
{id:42,n:'น้ำหอมกลิ่นดอกไม้ 50 มล.',c:'เครื่องสำอาง',p:1590,e:'💐',g:['#fbe3ee','#d27ca4'],s:'ทุกฤดู',t:'ใหม่',ns:1},
{id:43,n:'แป้งคุมมันเนื้อบางเบา',c:'เครื่องสำอาง',p:450,e:'🌸',g:['#f8e6dc','#e0a98f'],s:'ร้อน',ns:1}
];
let CATS=[];const mkCats=()=>{CATS=['ทั้งหมด',...new Set(P.filter(x=>!x.hide).map(x=>x.c))]};
const SZ=['S','M','L'];
const sel={};let cat='ทั้งหมด',sea='',q='',cart=[],disc=null;
const $=i=>document.getElementById(i);
const B=n=>'฿'+n.toLocaleString('th-TH');

function renderCats(){$('cats').innerHTML=CATS.map(c=>`<button class="cat ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('')}
function renderGrid(){
  const l=P.filter(x=>!x.hide&&(!sea||x.s===sea)&&(cat==='ทั้งหมด'||x.c===cat)&&x.n.toLowerCase().includes(q));
  $('grid').innerHTML=l.length?l.map(x=>`<div class="p"><div class="art" style="background:linear-gradient(160deg,${x.g[0]},${x.g[1]})">${x.t?`<span class="badge">${x.t}</span>`:''}${x.e}</div>
  <div class="info"><span class="c">${x.c}${SI[x.s]?' · '+SI[x.s]:''}</span><span class="n">${x.n}</span>
  ${x.ns||!CF.sizes?'':`<div class="sizes">${SZ.map(s=>`<button class="sz ${(sel[x.id]||'M')===s?'on':''}" data-id="${x.id}" data-s="${s}">${s}</button>`).join('')}</div>`}
  <div class="pr"><b>${B(x.p)}</b>${x.o?`<s>${B(x.o)}</s>`:''}</div>
  <button class="add" data-add="${x.id}">+ เพิ่มลงตะกร้า</button></div></div>`).join(''):'<div class="empty">ไม่พบสินค้า</div>';
}
function calc(){
  const sub=cart.reduce((a,i)=>a+i.p*i.q,0);
  let d=0;
  if(disc==='MODE10')d=Math.round(sub*.1);
  if(disc==='VOGUE200'&&sub>=4500)d=500;
  const m=U?Math.round((sub-d)*.05):0;const after=sub-d-m;
  const ship=!cart.length||after>=4500?0:150;
  const total=after+ship;
  const vat=Math.round(total*7/107);
  return{sub,d,m,ship,total,vat};
}
function renderCart(){
  const n=cart.reduce((a,i)=>a+i.q,0);
  $('cc').textContent=n;$('cnt').textContent=n?n+' ชิ้น':'';
  $('items').innerHTML=cart.length?cart.map((i,k)=>`<div class="it"><div class="th" style="background:linear-gradient(160deg,${i.g[0]},${i.g[1]})">${i.e}</div>
  <div><div class="nm">${i.n}</div><div class="sub">${i.s?'ไซส์ '+i.s+' · ':''}${B(i.p)}</div>
  <div class="qty"><button data-m="${k}">−</button><span>${i.q}</span><button data-pl="${k}">+</button></div></div>
  <div><div class="lt">${B(i.p*i.q)}</div><button class="rm" data-rm="${k}">ลบ</button></div></div>`).join(''):'<div class="empty">🛍<br>ยังไม่มีสินค้าในตะกร้า</div>';
  const c=calc();
  $('sum').innerHTML=`<div class="row"><span>ราคาสินค้า</span><span>${B(c.sub)}</span></div>
  ${c.d?`<div class="row d"><span>ส่วนลด (${disc})</span><span>−${B(c.d)}</span></div>`:''}
  ${c.m?`<div class="row d"><span>ส่วนลดสมาชิก 5%</span><span>-${B(c.m)}</span></div>`:''}<div class="row"><span>ค่าจัดส่ง</span><span>${c.ship?B(c.ship):'ฟรี'}</span></div>
  <div class="row"><span>ภาษีมูลค่าเพิ่ม 7% (รวมในราคาแล้ว)</span><span>${B(c.vat)}</span></div>
  <div class="row t"><span>ยอดสุทธิ</span><span>${B(c.total)}</span></div>`;
}
function add(id){
  const x=P.find(p=>p.id===id),s=x.ns?'':(sel[id]||'M');
  const f=cart.find(i=>i.id===id&&i.s===s);
  f?f.q++:cart.push({id,n:x.n,p:x.p,e:x.e,g:x.g,s,q:1});
  renderCart();
}
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.dataset.c){cat=t.dataset.c;renderCats();renderGrid()}
  if(t.dataset.add)add(+t.dataset.add);
  if(t.dataset.s){sel[t.dataset.id]=t.dataset.s;renderGrid()}
  if(t.dataset.pl){cart[+t.dataset.pl].q++;renderCart()}
  if(t.dataset.m){const i=cart[+t.dataset.m];if(--i.q<1)cart.splice(+t.dataset.m,1);renderCart()}
  if(t.dataset.rm){cart.splice(+t.dataset.rm,1);renderCart()}
});
$('q').oninput=e=>{q=e.target.value.trim().toLowerCase();renderGrid()};
$('cb').onclick=()=>$('cart').classList.toggle('open');
$('clr').onclick=()=>{cart=[];disc=null;$('msg').textContent='';renderCart()};
$('ap').onclick=()=>{
  const v=$('code').value.trim().toUpperCase(),m=$('msg'),s=cart.reduce((a,i)=>a+i.p*i.q,0);
  if(v==='MODE10'){disc=v;m.style.color='var(--ok)';m.textContent='ใช้โค้ดสำเร็จ: ลด 10%'}
  else if(v==='VOGUE200'){if(s>=4500){disc=v;m.style.color='var(--ok)';m.textContent='ใช้โค้ดสำเร็จ: ลด ฿500'}else{disc=null;m.style.color='var(--acc)';m.textContent='ต้องซื้อครบ ฿4,500'}}
  else{disc=null;m.style.color='var(--acc)';m.textContent='โค้ดไม่ถูกต้อง'}
  renderCart();
};
$('go').onclick=()=>{
  if(!cart.length){$('msg').style.color='var(--acc)';$('msg').textContent='กรุณาเพิ่มสินค้าก่อนชำระเงิน';return}
  const c=calc(),no='CH'+String(Date.now()).slice(-6);recOrder(no,c);
  $('rc').innerHTML=`<h3>Chainski</h3><div class="c">ใบเสร็จรับเงิน · ${no}<br>${new Date().toLocaleString('th-TH')}</div><hr>
  ${cart.map(i=>`<div class="r"><span>${i.n}${i.s?' ('+i.s+')':''} ×${i.q}</span><span>${B(i.p*i.q)}</span></div>`).join('')}<hr>
  <div class="r"><span>ราคาสินค้า</span><span>${B(c.sub)}</span></div>
  ${c.d?`<div class="r"><span>ส่วนลด</span><span>−${B(c.d)}</span></div>`:''}
  ${c.m?`<div class="r"><span>ส่วนลดสมาชิก 5%</span><span>-${B(c.m)}</span></div>`:''}<div class="r"><span>ค่าจัดส่ง</span><span>${c.ship?B(c.ship):'ฟรี'}</span></div>
  <div class="r"><span>VAT 7%</span><span>${B(c.vat)}</span></div><hr>
  <div class="r" style="font-size:18px;font-weight:600"><span>ยอดสุทธิ</span><span>${B(c.total)}</span></div>
  <button id="done">เสร็จสิ้น · ขอบคุณที่ใช้บริการ</button>`;
  $('md').classList.add('on');
  $('done').onclick=()=>{$('md').classList.remove('on');cart=[];disc=null;$('code').value='';$('msg').textContent='';renderCart()};
};
const HG=[['#0d0c0b','#2b2418','#8c6d1f'],['#0f2027','#203a43','#2c5364'],['#42275a','#734b6d','#d98ca3'],['#134e4a','#2f7d5b','#9bd1a8'],['#7c2d12','#c2410c','#f59e0b']];
const CF0={bn:'Chainski',htag:'DECEMBER ISSUE',hh:'what you finding for?',hp:'ใช้โค้ด MODE10 ลด 10% หรือ VOGUE200 ลด ฿500 เมื่อซื้อครบ ฿4,500 · ส่งฟรีเมื่อครบ ฿4,500',hero:1,hc:0,ha:'left',cols:0,rad:0,ar:'4/5',acc:'',sizes:1,cl:0};
const SMAP={1:'ร้อน',2:'ร้อน',3:'ทุกฤดู',4:'ร้อน',5:'ทุกฤดู',6:'ทุกฤดู',7:'หนาว',8:'หนาว',9:'ทุกฤดู',10:'หนาว',11:'ร้อน',12:'ทุกฤดู',13:'ทุกฤดู'};
const SI={ร้อน:'☀️ ร้อน',ฝน:'🌧 ฝน',หนาว:'❄️ หนาว'};
P.forEach(p=>{if(p.s===undefined)p.s=SMAP[p.id]||'ทุกฤดู'});
const lux=v=>Math.round(v*3/100)*100-10;P.forEach(p=>{p.p=lux(p.p);if(p.o)p.o=lux(p.o)});
const P0=JSON.stringify(P);let CF={...CF0};
try{const s=JSON.parse(localStorage.getItem('chainski_cfg')||'null');if(s&&s.pv===4){Object.assign(CF,s.cf);if(s.products){P.length=0;P.push(...s.products)}}}catch(e){}
const save=()=>{try{localStorage.setItem('chainski_cfg',JSON.stringify({cf:CF,products:P,pv:4}))}catch(e){}};
const E=s=>String(s).replace(/[&'<>]/g,c=>'&#'+c.charCodeAt(0)+';');
function apply(){
$('bn').textContent=CF.bn;document.title=CF.bn+' · ระบบ POS ร้านเสื้อผ้าแฟชั่น';
$('htag').textContent=CF.htag;$('hh').textContent=CF.hh;$('hp').textContent=CF.hp;
const h=$('hero'),g=HG[CF.hc];h.style.display=CF.hero?'':'none';h.style.background='linear-gradient(120deg,'+g[0]+','+g[1]+' 60%,'+g[2]+')';h.style.textAlign=CF.ha;h.classList.toggle('c',CF.ha==='center');
const s=document.documentElement.style;CF.acc?s.setProperty('--acc',CF.acc):s.removeProperty('--acc');
s.setProperty('--r',CF.rad+'px');s.setProperty('--ar',CF.ar);
$('grid').style.gridTemplateColumns=CF.cols?'repeat('+CF.cols+',1fr)':'';
document.querySelector('.layout').classList.toggle('cl',!!CF.cl);
mkCats();if(!CATS.includes(cat))cat='ทั้งหมด';renderCats();renderGrid();}
function admin(){
const f=(k,l)=>`<label>${l}<input type='text' data-k='${k}' value='${E(CF[k])}'></label>`;
const c=(k,l)=>`<label>${l}<input type='checkbox' data-k='${k}' ${CF[k]?'checked':''}></label>`;
const S=(k,l,o,n)=>`<label>${l}<select data-k='${k}' ${n?'data-n=1':''}>${o.map(([v,t])=>`<option value='${v}' ${String(CF[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
$('adm').innerHTML=`<h2>⚙ หลังบ้าน <button class='x' id='ax'>✕</button></h2>
<h4>ข้อมูลร้าน</h4>${f('bn','ชื่อร้าน')}
<h4>แบนเนอร์</h4>${c('hero','แสดงแบนเนอร์')}${f('htag','ป้ายเล็ก')}${f('hh','หัวข้อ')}<label>ข้อความรอง<textarea data-k='hp' rows='3'>${E(CF.hp)}</textarea></label>
<label>สีแบนเนอร์<span class='sw'>${HG.map((g,i)=>`<button data-hc='${i}' class='${CF.hc===i?'on':''}' style='background:linear-gradient(120deg,${g[0]},${g[2]})'></button>`).join('')}</span></label>
${S('ha','การจัดข้อความ',[['left','ชิดซ้าย'],['center','กึ่งกลาง']])}
<h4>เลย์เอาต์หน้าร้าน</h4>
${S('cols','จำนวนคอลัมน์สินค้า',[[0,'อัตโนมัติ'],[2,'2 คอลัมน์'],[3,'3 คอลัมน์'],[4,'4 คอลัมน์'],[5,'5 คอลัมน์']],1)}
${S('rad','มุมการ์ดสินค้า',[[0,'เหลี่ยม'],[16,'มน'],[28,'มนมาก']],1)}
${S('ar','สัดส่วนรูปสินค้า',[['4/5','แนวตั้ง 4:5'],['1/1','จัตุรัส 1:1'],['3/4','แนวตั้ง 3:4']])}
${S('cl','ตำแหน่งตะกร้า',[[0,'ด้านขวา'],[1,'ด้านซ้าย']],1)}
${c('sizes','แสดงปุ่มเลือกไซส์')}
<label>สีหลัก<input type='color' data-k='acc' value='${CF.acc||'#b8324a'}'></label>
<h4>จัดการสินค้า (${P.length})</h4>
${P.map((p,i)=>`<div class='prow'><input data-pi='${i}' data-pf='e' value='${E(p.e)}' style='width:44px;text-align:center'><input class='nm2' data-pi='${i}' data-pf='n' value='${E(p.n)}'><input data-pi='${i}' data-pf='p' type='number' value='${p.p}' style='width:80px'><input data-pi='${i}' data-pf='c' value='${E(p.c)}' style='width:110px'><select data-pi='${i}' data-pf='s' style='width:90px'>${['ร้อน','ฝน','หนาว','ทุกฤดู'].map(v=>`<option ${p.s===v?'selected':''}>${v}</option>`).join('')}</select><label style='padding:0'><input type='checkbox' data-pi='${i}' data-pf='hide' ${p.hide?'checked':''}>ซ่อน</label><button class='x' data-del='${i}'>🗑</button></div>`).join('')}
<h4>สมาชิก (${Object.keys(MB).length})</h4>${Object.entries(MB).map(([e,m])=>`<div class='prow'><span class='nm2'>${E(m.name)}<br><small style='color:var(--mute)'>${E(e)} · ${m.pts} แต้ม · สมัคร ${m.at}</small></span><button class='x' data-dm='${E(e)}'>🗑</button></div>`).join('')||'<div class=empty>ยังไม่มีสมาชิก</div>'}<button class='b' id='addp'>+ เพิ่มสินค้าใหม่</button><button class='b r' id='rst'>รีเซ็ตทั้งหมดเป็นค่าเริ่มต้น</button>`;}
$('adm').addEventListener('input',e=>{const t=e.target,k=t.dataset.k;
if(k){CF[k]=t.type==='checkbox'?+t.checked:t.dataset.n?+t.value:t.value;apply();save()}
if(t.dataset.pi!==undefined){const f=t.dataset.pf;P[+t.dataset.pi][f]=t.type==='checkbox'?t.checked:f==='p'?(+t.value||0):t.value;mkCats();if(!CATS.includes(cat))cat='ทั้งหมด';renderCats();renderGrid();save()}});
$('adm').addEventListener('click',e=>{const t=e.target;
if(t.id==='ax')$('adm').classList.remove('on');
if(t.dataset.hc!==undefined){CF.hc=+t.dataset.hc;admin();apply();save()}
if(t.dataset.del!==undefined){P.splice(+t.dataset.del,1);admin();apply();save()}
if(t.dataset.dm){delete MB[t.dataset.dm];if(U===t.dataset.dm){U=null;sv(UK,null)}sv(MK,MB);admin();upd();renderCart()}
if(t.id==='addp'){P.push({id:Date.now(),n:'สินค้าใหม่',c:'เสื้อ',p:1500,e:'👕',g:['#e5e5e5','#a0a0a0'],s:'ทุกฤดู'});admin();apply();save()}
if(t.id==='rst'){CF={...CF0};P.length=0;P.push(...JSON.parse(P0));admin();apply();save()}});
$('ab').onclick=()=>{admin();$('adm').classList.add('on')};
const MK='chainski_members',UK='chainski_user';
const ld=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let MB=ld(MK)||{},U=ld(UK),AM='in';if(U&&!MB[U])U=null;
const hx=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function upd(){$('ub').textContent=U?'👤 '+MB[U].name:'👤 เข้าสู่ระบบ'}
function recOrder(no,c){if(!U)return;const m=MB[U];m.pts+=Math.floor(c.total/100);m.orders.push({no,t:c.total,d:new Date().toLocaleDateString('th-TH')});sv(MK,MB)}
function authUI(mode){AM=mode;const m=U?MB[U]:null;
if(m){$('rc').innerHTML=`<h3 style='font-size:20px'>บัญชีสมาชิก</h3><div class='c'>${E(m.name)} · ${E(U)}</div><div class='r'><span>แต้มสะสม</span><b>${m.pts} แต้ม</b></div><div class='r'><span>สิทธิ์สมาชิก</span><span>ลด 5% ทุกออเดอร์</span></div><hr><div style='font-size:12px;color:var(--mute)'>ประวัติการสั่งซื้อ</div>${m.orders.length?m.orders.slice(-5).reverse().map(o=>`<div class='r'><span>${o.no} · ${o.d}</span><span>${B(o.t)}</span></div>`).join(''):'<div class=c style=margin-top:8px>ยังไม่มีคำสั่งซื้อ</div>'}<button id='lo'>ออกจากระบบ</button><button id='cl2' style='background:var(--bg);color:var(--ink);border:1px solid var(--line);margin-top:8px'>ปิด</button>`}
else{const up=mode==='up';$('rc').innerHTML=`<h3 style='font-size:20px'>${up?'สมัครสมาชิก':'เข้าสู่ระบบ'}</h3><div class='c'>สมาชิกรับส่วนลด 5% และแต้มสะสมทุกออเดอร์</div>${up?`<input id='an' placeholder='ชื่อ-นามสกุล' autocomplete='name'><input id='aph' placeholder='เบอร์โทรศัพท์' inputmode='tel'>`:''}<input id='ae' placeholder='อีเมล' inputmode='email' autocomplete='email'><input id='ap2' type='password' placeholder='รหัสผ่าน' autocomplete='${up?'new-password':'current-password'}'>${up?`<input id='ap3' type='password' placeholder='ยืนยันรหัสผ่าน' autocomplete='new-password'>`:''}<div class='msg' id='am'></div><button id='sub'>${up?'สมัครสมาชิก':'เข้าสู่ระบบ'}</button><button id='sw' style='background:none;color:var(--ink);border:1px solid var(--line);margin-top:8px'>${up?'มีบัญชีแล้ว? เข้าสู่ระบบ':'ยังไม่มีบัญชี? สมัครสมาชิก'}</button>`}}
async function authGo(up){const g=i=>$(i).value.trim(),em=g('ae').toLowerCase(),pw=$('ap2').value,am=$('am');
const err=t=>{am.style.color='var(--acc)';am.textContent=t};
if(!/^\S+@\S+\.\S+$/.test(em))return err('อีเมลไม่ถูกต้อง');
try{if(up){if(!g('an'))return err('กรุณากรอกชื่อ');if(pw.length<6)return err('รหัสผ่านอย่างน้อย 6 ตัวอักษร');if(pw!==$('ap3').value)return err('รหัสผ่านไม่ตรงกัน');if(MB[em])return err('อีเมลนี้ถูกใช้สมัครแล้ว');
const salt=Math.random().toString(36).slice(2);MB[em]={name:g('an'),phone:g('aph'),salt,hash:await hx(salt+pw),pts:0,orders:[],at:new Date().toLocaleDateString('th-TH')}}
else{const m=MB[em];if(!m||m.hash!==await hx(m.salt+pw))return err('อีเมลหรือรหัสผ่านไม่ถูกต้อง')}}catch(e){return err('ไม่สามารถดำเนินการได้ในเบราว์เซอร์นี้')}
U=em;sv(MK,MB);sv(UK,U);upd();renderCart();authUI()}
$('rc').addEventListener('click',e=>{const t=e.target;
if(t.id==='sub')authGo(AM==='up');
if(t.id==='sw')authUI(AM==='up'?'in':'up');
if(t.id==='lo'){U=null;sv(UK,null);upd();renderCart();$('md').classList.remove('on')}
if(t.id==='cl2')$('md').classList.remove('on')});
$('md').addEventListener('click',e=>{if(e.target.id==='md')$('md').classList.remove('on')});
$('ub').onclick=()=>{authUI('in');$('md').classList.add('on')};
const SEAS=[['','ทุกฤดูกาล'],['ร้อน','☀️ ฤดูร้อน'],['ฝน','🌧 ฤดูฝน'],['หนาว','❄️ ฤดูหนาว']];
function renderSeas(){$('seas').innerHTML=SEAS.map(([v,l])=>`<button class='cat ${sea===v?'on':''}' data-sea='${v}'>${l}</button>`).join('')}
$('seas').onclick=e=>{const v=e.target.dataset.sea;if(v!==undefined){sea=v;renderSeas();renderGrid()}};
renderSeas();
apply();renderCart();upd();
