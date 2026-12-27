/* ---------- DATA ---------- */
const WORLDS=[['Fire World','Emberoar'],['Underwater World','Tidalotl'],['Earth World','Thundertoise'],['Wind World','Dandelia'],['Ice World','Snowlette'],['Technology World','GLITCH']].map(([n,b])=>({n,b}));
/* every hero has four skills of its own, one from each class; the main class adds a bonus */
const CLS={
f:{n:'FIGHTER',t:'นักสู้',c:'#ff4a3d',e:'แรง 1 และได้โล่',p:'แรง 2 เมื่อมีโล่อยู่แล้ว'},
m:{n:'MAGE',t:'นักเวท',c:'#9b5cff',e:'ชาร์จ 1 ครั้ง แล้วครั้งต่อไปแรง 3',p:'ชาร์จแล้วแรง 4'},
s:{n:'SUPPORT',t:'ซัพพอร์ต',c:'#1fb56b',e:'แรง 1 และเพิ่มหัวใจ 1 ดวง',p:'เพิ่มหัวใจ 2 ดวง'},
a:{n:'ADC',t:'นักยิง',c:'#1398d8',e:'แรงเท่าจำนวนข้อที่ถูกติดกัน สูงสุด 3',p:'แรงเพิ่มอีก 1'}};
const SKILL={
blaze:['Flame Punch|หมัดเพลิง','Fireball|ลูกไฟ','Warm Drum|กลองอุ่นใจ','Spark Shot|ยิงประกายไฟ'],
ember:['Wing Slash|ปีกฟาด','Solar Flare|เปลวสุริยะ','Healing Feather|ขนนกเยียวยา','Feather Storm|พายุขนนก'],
marina:['Tail Whip|หางฟาด','Bubble Blast|ระเบิดฟองน้ำ','Sea Song|เพลงแห่งทะเล','Pearl Shot|กระสุนไข่มุก'],
kraken:['Tentacle Smash|หนวดทุบ','Ink Spell|เวทหมึก','Lucky Paint|สีนำโชค','Ink Splash|สาดหมึก'],
terra:['Shield Bash|กระแทกโล่','Vine Trap|กับดักเถาวัลย์','Forest Blessing|พรแห่งป่า','Seed Shot|ยิงเมล็ด'],
boulder:['Rock Fist|กำปั้นหิน','Quake|แผ่นดินไหว','Moss Care|มอสเยียวยา','Stone Throw|ขว้างหิน'],
zephyr:['Spin Kick|เตะหมุน','Whirlwind|ลมหมุน','Fresh Breeze|สายลมสดชื่น','Air Cutter|ใบมีดลม'],
gale:['Fan Strike|พัดฟาด','Sky Dance|ระบำฟ้า','Gentle Wind|ลมโอบอุ้ม','Twin Fans|พัดคู่'],
frost:['Ice Sword|ดาบน้ำแข็ง','Blizzard|พายุหิมะ','Snow Rest|พักใต้หิมะ','Icicle Shot|หอกน้ำแข็ง'],
aurora:['Fox Claw|กรงเล็บจิ้งจอก','Northern Lights|แสงเหนือ','Lantern Glow|โคมอบอุ่น','Star Shot|ยิงดาว'],
volt:['Shock Punch|หมัดไฟฟ้า','Code Storm|พายุโค้ด','System Repair|ซ่อมระบบ','Laser Beam|ลำแสงเลเซอร์'],
nova:['Mirror Dash|พุ่งกระจก','Prism Light|แสงปริซึม','Reboot|รีบูต','Photon Shot|ยิงโฟตอน'],
champ:['Flying Knee|เข่าลอย','Golden Aura|ออร่าทอง','Fighting Spirit|ใจนักสู้','Power Punch|หมัดส่งพลัง'],
astra:['Book Smash|ตำราฟาด','Meteor|อุกกาบาต','Moonlight|แสงจันทร์รักษา','Star Dust|ละอองดาว'],
tempo:['Lute Swing|ฟาดพิณ','High Note|โน้ตเสียงสูง','Sweet Melody|ทำนองหวาน','Music Arrow|ลูกศรดนตรี'],
skye:['Bow Strike|คันธนูฟาด','Crystal Spell|เวทคริสตัล','First Aid|ปฐมพยาบาล','Triple Shot|ยิงสามดอก'],
shade:['Moon Blade|ดาบจันทร์','Night Mist|หมอกราตรี','Quiet Rest|พักในเงา','Star Dart|ดาวซัด'],
cocoa:['Whisk Swing|ฟาดตะกร้อ','Sugar Storm|พายุน้ำตาล','Sweet Treat|ขนมเติมใจ','Candy Shot|ยิงลูกกวาด']};
const skillOf=(ch,k)=>SKILL[ch]['fmsa'.indexOf(k)].split('|');
/* name, element, main class, ultimate, what it does */
const CH={
blaze:['Flare',0,'f','INFERNO','โจมตีแรง 4 หน่วย'],ember:['Phoebe',0,'s','REBIRTH','หัวใจเต็ม และโจมตี 2 หน่วย'],
marina:['Pearl',1,'s','HIGH TIDE','หัวใจเต็ม ได้โล่ และโจมตี 2 หน่วย'],kraken:['Inky',1,'m','BLACK INK','โจมตี 3 หน่วย และพ่นหมึกใส่จอคนที่นำอยู่'],
terra:['Clover',2,'f','SANCTUARY','ไม่เสียหัวใจตลอดการสู้นี้ และโจมตี 2 หน่วย'],boulder:['Pebble',2,'f','EARTHBREAK','ทุบแรง 3 หน่วย และมอนสเตอร์มึน 1 ตา'],
zephyr:['Swirly',3,'m','SKY HEIST','ฉกแต้ม 300 และโจมตี 2 หน่วย'],gale:['Plume',3,'a','TWIN STORM','โจมตีสองเท่าตลอดการสู้นี้'],
frost:['Snowy',4,'m','TIME FREEZE','แช่แข็งมอนสเตอร์ 2 ตา และโจมตี 2 หน่วย'],aurora:['Luma',4,'s','CLEAR SKY','ตัดตัวเลือกผิด ใน 3 คำถามถัดไป'],
volt:['Byte',5,'a','OVERRIDE','แฮ็กท่าไม้ตายของฮีโร่คนอื่นมาใช้แบบสุ่ม'],nova:['Mimi',5,'a','MIRROR','ตอบผิดเมื่อไร มอนสเตอร์เจ็บแทน ตลอดการสู้นี้'],
champ:['Champ',6,'f','EIGHT LIMBS','หมัด ศอก เข่า เตะ แรง 3 หน่วย และได้โล่'],astra:['Astra',7,'m','STARFALL','ดาวตกแรง 3 หน่วย และตัดตัวเลือกผิด ใน 2 คำถามถัดไป'],
tempo:['Tempo',8,'s','ENCORE','หัวใจเต็ม โจมตี 2 หน่วย และได้พลังคืน 2 ช่อง'],skye:['Skye',9,'a','CRYSTAL RAIN','ฝนธนูแรง 3 หน่วย และได้ 200 แต้ม'],
shade:['Shade',10,'a','MIDNIGHT','เงาห้าร่างรุมแรง 3 หน่วย และหลบการโจมตีได้ 2 ครั้ง'],cocoa:['Cocoa',11,'s','SUGAR RUSH','เค้กยักษ์แรง 3 หน่วย และเพิ่มหัวใจทุกครั้งที่ตอบถูก ตลอดการสู้นี้']};
const TEAM_EN=['Team Hawk','Team Shark','Team Tiger','Team Snake','Team Wolf','Team Bull'],PRAISE=['Great job!','Excellent!','Well done!','Awesome!','Brilliant!','Nice work!'];
const TEAM=[['ทีมเหยี่ยว','#ff9f1c'],['ทีมฉลาม','#25b8e8'],['ทีมเสือ','#ff4f79'],['ทีมงู','#4fc46a'],['ทีมหมาป่า','#b98cff'],['ทีมกระทิง','#f2e14c']];
const SHAPE=['M12 2 23 21H1Z','M12 1 23 12 12 23 1 12Z','M12 1A11 11 0 1 0 12 23 11 11 0 1 0 12 1Z','M2 2H22V22H2Z'];
const SAMPLE=`If I ___ you, I would talk to the teacher.
*were
am
be
will be

She has lived in Khon Kaen ___ 2015.
*since
for
during
from

The opposite of "generous" is ___.
*selfish
kind
wealthy
honest

By the time we arrived, the film ___.
*had already started
has already started
already starts
will start

The new library ___ next month.
*will be opened
will open by
is opening it
has been opened

"Reluctant" is closest in meaning to ___.
*unwilling
eager
careless
certain

I'm looking forward to ___ from you.
*hearing
hear
heard
be heard

___ the heavy rain, the match continued.
*Despite
Although
Because
However

He asked me where I ___.
*lived
do live
did live
am living at

The woman ___ car was stolen called the police.
*whose
who
which
whom

"Could you give me a hand?" means the speaker wants ___.
*help
money
a handshake
a present

Hardly ___ sat down when the phone rang.
*had I
I had
did I
have I

This exercise is ___ than the last one.
*far more difficult
more difficulter
most difficult
as difficult

You ___ smoke here. It is against the law.
*mustn't
needn't
don't have to
might not

"To postpone" means to ___.
*delay
cancel
hurry
repeat

Neither the students nor the teacher ___ late.
*was
were
are
have been

I'd rather ___ at home tonight.
*stay
to stay
staying
stayed

"Scarce" water means there is ___ water.
*very little
clean
plenty of
no safe`;
/* six places on every map; reaching one gives its reward once per world */
const PLACE=[['โรงตีเหล็กลาวา','บ่อน้ำพุร้อน','ถ้ำไข่มังกร','หอกลองไฟ','ศาลเปลวไฟ','ปราสาทภูเขาไฟ'],['เรือโจรสลัดจม','สวนปะการัง','หอยมุกยักษ์','ประภาคารใต้น้ำ','ศาลาแมงกะพรุน','วังเปลือกหอย'],['บ้านเห็ด','เหมืองคริสตัล','วงหินโบราณ','ห้องสมุดต้นไม้','กังหันน้ำ','ปราสาทป่า'],['กังหันลม','สถานีบอลลูน','หอระฆังลม','รังนกยักษ์','ท่าเรือเหาะ','ปราสาทเมฆ'],['บ้านอิกลู','ลานสเกต','ถ้ำแสงเหนือ','โรงโกโก้ร้อน','หอดูดาว','ปราสาทคริสตัล'],['โรงงานหุ่นยนต์','ตู้เกมอาร์เคด','สถานีชาร์จ','จานดาวเทียม','แล็บโฮโลแกรม','หอเซิร์ฟเวอร์'],['เรือโจรสลัด','หมู่บ้านต้นปาล์ม','ลากูนน้ำตก','วิหารโบราณ','หอสังเกตการณ์','พิพิธภัณฑ์สมบัติ','ถ้ำคริสตัล']];
const CREDIT="เกมนี้สร้างโดย คุณครูเทพเทวัญ ดวงดี ครูชำนาญการพิเศษ โรงเรียนผดุงนารี";
/* ---------- HELPERS ---------- */
const $=s=>document.querySelector(s),app=$('#app');
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=n=>Math.floor(Math.random()*n),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),uid=()=>Math.random().toString(36).slice(2,10);
const store={get(k){try{return JSON.parse(localStorage.getItem('lastcore.'+k))}catch{return null}},set(k,v){try{localStorage.setItem('lastcore.'+k,JSON.stringify(v))}catch{}}};
const nav=u=>{try{history.replaceState(null,'',u)}catch{}};
let tt;const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',3200)};
const world=w=>{document.body.dataset.w=w;$('#sky').innerHTML=scene(w)};
const shp=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="${SHAPE[i]}"/></svg>`;
const script=(...u)=>u.reduce((p,x)=>p.catch(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=x;s.onload=ok;s.onerror=no;document.head.append(s)})),Promise.reject());
/* Questions: blank-line blocks with *correct, "A. / Answer: B" blocks, or rows "question | a | b | c | d | B" (tab or |). */
function parse(txt){
  const out=[],bad=[];const add=(q,c,a,src)=>{c=c.map(x=>x.trim());if(q&&c.length>=2&&c.length<=4&&a>=0&&a<c.length&&c.every(Boolean)){const o=c.map((t,i)=>[t,i===a]).sort(()=>Math.random()-.5);out.push({id:uid(),q:q.trim(),c:o.map(x=>x[0]),a:o.findIndex(x=>x[1]),n:0,ok:0})}else bad.push(src.trim().split('\n')[0].slice(0,50))};
  const blocks=[];for(const b of txt.replace(/\r/g,'').split(/\n\s*\n/)){const ls=b.split('\n').filter(x=>x.trim());if(ls.length&&ls.every(l=>/[\t|]/.test(l)))blocks.push(...ls);else if(ls.length)blocks.push(ls.join('\n'))}
  for(const b of blocks){
    if(!b.includes('\n')&&/[\t|]/.test(b)){const f=b.split(/\t|\|/).map(x=>x.trim());while(f.length&&!f.at(-1))f.pop();const k=f.pop()||'',c=f.slice(1);let a=/^[a-d]$/i.test(k)?k.toUpperCase().charCodeAt(0)-65:/^[1-4]$/.test(k)&&!c.includes(k)?k-1:c.indexOf(k);add(f[0],c,a,b);continue}
    let q=[],c=[],a=-1,key='';for(let l of b.split('\n').map(x=>x.trim())){
      const an=l.match(/^(?:answer|ans|key|เฉลย|ตอบ)\s*[:.：]?\s*\(?([a-dก-ง1-4])(?![a-z])/i);if(an&&c.length){key=an[1];continue}
      const star=/^\*/.test(l);if(star)l=l.replace(/^\*\s*/,'');const op=l.match(/^\(?([a-dกขคง])[.)]\s*(.+)/i);
      if(star){a=c.length;c.push(op?op[2]:l)}else if(op)c.push(op[2]);else q.push(l)}
    if(key)a='abcd'.indexOf(key.toLowerCase())>=0?'abcd'.indexOf(key.toLowerCase()):'กขคง'.indexOf(key)>=0?'กขคง'.indexOf(key):key-1;
    if(a>=0&&!key&&q.length>1&&c.length===1){const ls=b.split('\n').map(x=>x.trim());const si=ls.findIndex(x=>/^\*/.test(x));let s=1;c=ls.slice(s).map(x=>x.replace(/^\*\s*/,''));a=si-s;q=[ls[0]]}
    add(q.join('\n').replace(/^(\d+)[.)]\s*/,''),c,a,b)}
  return{out,bad}}
/* ---------- NETWORK: public MQTT relay + BroadcastChannel (same computer) ---------- */
const BROKERS=window.LASTCORE_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
const Net={cl:null,bc:null,seen:new Set(),room:'',on:null,up:false,
  async open(room,topics,on,status){this.close();this.room=room;this.on=on;this.t=topics;
    try{this.bc=new BroadcastChannel('lastcore-'+room);this.bc.onmessage=e=>this.t.includes(e.data[0])&&this.got(e.data[1])}catch{}
    try{if(!window.mqtt)await script('https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js','https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js')}catch{status(false);return}
    if(this.room!==room)return;
    const c=this.cl=mqtt.connect(BROKERS[+room[0]]||BROKERS[0],{clientId:'lc'+uid()+uid(),reconnectPeriod:1500,connectTimeout:7000,keepalive:30,clean:true});
    c.on('connect',()=>c.subscribe(topics.map(x=>this.path(x)),{qos:1},()=>{this.up=true;status(true)}));
    c.on('close',()=>{this.up=false;status(false)});c.on('error',()=>{});
    c.on('message',(_,m)=>{try{this.got(JSON.parse(m.toString()))}catch{}})},
  path(t){return'lastcore/v1/'+this.room+'/'+t},
  got(m){if(!m||this.seen.has(m._))return;this.seen.add(m._);if(this.seen.size>4000)this.seen=new Set([...this.seen].slice(-1000));this.on(m)},
  pub(t,m){m={...m,_:uid()};this.bc?.postMessage([t,m]);if(this.up)this.cl.publish(this.path(t),JSON.stringify(m),{qos:1})},
  close(){this.cl?.end(true);this.bc?.close();this.cl=this.bc=null;this.up=false}};
/* find the first relay that answers, so the room code can carry its number */
async function pickBroker(){try{if(!window.mqtt)await script('https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js','https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js')}catch{return 0}
  const tries=BROKERS.map(u=>new Promise(r=>{let c;const t=setTimeout(()=>{c?.end(true);r(false)},5000);try{c=mqtt.connect(u,{reconnectPeriod:0,connectTimeout:4500,clientId:'lc'+uid()});c.on('connect',()=>{clearTimeout(t);c.end(true);r(true)});c.on('error',()=>{})}catch{clearTimeout(t);r(false)}}));
  for(let i=0;i<tries.length;i++)if(await tries[i])return i;return 0}
