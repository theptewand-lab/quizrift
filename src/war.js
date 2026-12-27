/* ---------- ISLAND LORD: students who have finished may fire the ship's cannon at friends ----------
   mischief only: nobody loses points, a hit friend is safe for 30 seconds and gets 15 coins, and the teacher can switch it off */
const AMMO={
meteor:['Meteor','อุกกาบาต 3 ลูกตกใส่','#d8321c'],
ambush:['Ambush','ส่งมอนสเตอร์ไปดักทาง ต้องสู้ก่อน','#8a3a1c'],
tornado:['Tornado','พัดปลิวไปอีกมุมเมือง','#2a9bb8'],
upside:['Upside Down','จอยบังคับกลับทิศ 12 วินาที','#7a2cc9'],
rage:['Monster Rage','มอนสเตอร์ตัวต่อไป หัวใจ +2','#b3122e'],
curse:['Word Curse','ต้องตอบคำศัพท์ให้ถูกก่อนเดินต่อ','#0f6b5e'],
shrink:['Shrink','ตัวจิ๋ว 30 วินาที เห็นบนจอครูด้วย','#c24a9b'],
thunder:['Thunder','ฟ้าผ่า เสียหัวใจ 1 ดวง','#c98a00']};
const ammo=()=>M.am??={};
const ammoN=()=>Object.values(ammo()).reduce((a,b)=>a+b,0);
function load(k,n=1){ammo()[k]=(ammo()[k]||0)+n;const e=$('.amn');if(e)e.textContent=ammoN()}
for(const k in AMMO)TBOX['c_'+k]=[AMMO[k][0],'กระสุน: '+AMMO[k][1],AMMO[k][2],()=>{load(k);toast(`ได้กระสุน ${AMMO[k][0]} กดปุ่มปืนใหญ่เพื่อยิง`)},1];
const BALL='<svg viewBox="0 0 48 40"><path d="M6 14 34 6Q44 6 44 15T34 24L10 26Z" fill="#3a3f55" stroke="#1a1030" stroke-width="3" stroke-linejoin="round"/><circle cx="15" cy="29" r="8.5" fill="#b9702f" stroke="#1a1030" stroke-width="3"/><circle cx="15" cy="29" r="2.5" fill="#1a1030"/><path d="M44 8 47 5M45 15H48M44 21 47 24" stroke="#ff7a1c" stroke-width="3"/></svg>';
let Cn=null;
function cannon(){Cn={a:Object.keys(ammo()).find(k=>ammo()[k]>0)||'',l:null};send({k:'lst'});cannonUI()}
function cannonUI(){if(!Cn)return;const own=Object.entries(ammo()).filter(([,n])=>n>0);modal(`<h2>ปืนใหญ่เจ้าเกาะ</h2>${own.length?`<div class="amo">${own.map(([k,n])=>`<button data-am="${k}" class="${k===Cn.a?'on':''}" style="--k:${AMMO[k][2]}"><b>${AMMO[k][0]} x${n}</b><small>${AMMO[k][1]}</small></button>`).join('')}</div><h3>ยิงใส่ใคร</h3><div class="tgt">${!Cn.l?'<p class="hint">กำลังหาเป้า...</p>':Cn.l.length?Cn.l.map(([id,n,ch,w,q,sh])=>`<button data-tg="${id}" ${sh?'disabled':''}>${CH[ch]?mask(ch):''}<b>${E(n)}</b><small>${sh?'มีโล่อยู่':w===6?'บนเกาะ':(WORLDS[w]?.n||'').replace(' World','')+' '+(q+1)+'/10'}</small></button>`).join(''):'<p class="hint">ยังไม่มีเป้าให้ยิง</p>'}</div>`:'<p class="hint">กระสุนหมดแล้ว ขุดกล่องสมบัติหากระสุนเพิ่ม</p>'}<button class="b" id="cnx">ปิด</button>`,'cnb');
  $('#cnx').onclick=()=>{Cn=null;ov().innerHTML=''};ov().querySelectorAll('[data-am]').forEach(b=>b.onclick=()=>{Cn.a=b.dataset.am;Snd.fx('click');cannonUI()});ov().querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const a=Cn.a;if(!(ammo()[a]>0))return;ammo()[a]--;sv();send({k:'atk',t:b.dataset.tg,a});Cn=null;ov().innerHTML='';const e=$('.amn');if(e)e.textContent=ammoN();const q=V?scr(M.x,M.y-30):[innerWidth/2,innerHeight/2];Snd.fx('boom');Vfx.shake(16,350);Vfx.flash('#ffb01f',.4,.25);Vfx.burst(q[0],q[1],['#ffffff','#c9c9d6','#ffb01f'],50,480,24,1);for(let i=0;i<8;i++)setTimeout(()=>Vfx.burst(q[0]+i*(innerWidth-q[0])/7,q[1]-i*q[1]/7,['#3a3f55','#ff7a1c'],8,120,20,.6),i*45)})}
/* being hit: it waits until the friend is walking again, so a question is never interrupted */
setInterval(()=>{if(M?.hq?.length&&V&&!ov().innerHTML&&!Hold&&!V.fly&&!V.hit){const[a,by]=M.hq.shift();struck(a,by)}},350);
async function struck(a,by){const v=V,A=AMMO[a];if(!A)return;v.hit=1;const d=document.createElement('div');d.className='hitb';d.style.setProperty('--k',A[2]);d.innerHTML=`${BALL}<div><small>${E(by)} ยิงใส่คุณ!</small><b>${A[0]}</b></div>`;document.body.append(d);setTimeout(()=>d.remove(),2100);Snd.fx('alarm');navigator.vibrate?.([80,50,160]);const q=()=>scr(M.x,M.y-30);await wait(750);if(V!==v||!M)return;{const p=q();Vfx.beam(-40,-40,p[0],p[1],'#ff7a1c',36,.3);Vfx.burst(p[0],p[1],[A[2],'#ffb01f','#ffffff'],50,480,20,.9);Vfx.shake(15,350);Snd.fx('boom')}coin(15);if(a==='curse'||a==='ambush'){await wait(1300);if(V!==v||!M)return}
  if(a==='meteor')for(let i=0;i<3;i++)setTimeout(()=>{if(V===v)meteor()},i*650);
  if(a==='thunder'){const p=q();for(let i=0;i<4;i++)Vfx.bolt(p[0]+rnd(90)-45,-10,p[0],p[1],EL[5][1+i%3],.35,i*.09);Snd.fx('zap');M.hp=Math.max(1,M.hp-1);hudP()}
  if(a==='tornado'){const b=ptAt(v.w,Math.random()*CITY[v.w].len);V.to=null;V.fly={a:[M.x,M.y],b,t:0,d:1.3};Snd.fx('wind')}
  if(a==='upside'){V.rev=performance.now()+12000;toast('จอยกลับทิศ 12 วินาที')}
  if(a==='rage'){M.rage=1;toast('มอนสเตอร์ตัวต่อไปโกรธจัด หัวใจ +2')}
  if(a==='shrink'){v.me.classList.add('mini');setTimeout(()=>v.me.classList.remove('mini'),30000)}
  if(a==='curse'){let ok=false,n=0;while(!ok&&n++<3){const l=myWords();ok=await wordQ(l.length?l[rnd(l.length)]:v.w%6+'-'+rnd(10),'<h2 class="pw2">WORD CURSE</h2><p class="hint">ตอบถูก คำสาปหลุดทันที</p>');if(V!==v||!M)return}ov().innerHTML=''}
  if(a==='ambush'){await battle(ART.mons[v.w]||ART.mons[0],'สมุนของ '+E(by),1);if(V!==v||!M)return}
  v.hit=0;sv()}
/* host side */
function atkList(p){const now=Date.now();Net.pub('p/'+p.id,{k:'lst',l:G.noa?[]:rankP().filter(x=>x.id!==p.id).slice(0,60).map(x=>[x.id,x.n,x.ch,pw(x),Math.min(9,x.q),(x.sh||0)>now?1:0])})}
function atk(p,m){const t=G.players[m.t],now=Date.now(),back=x=>Net.pub('p/'+p.id,{k:'atr',a:m.a,x});if(!AMMO[m.a]||!p.rd)return;if(G.noa)return back('ครูปิดการป่วนเพื่อนอยู่');if(!t||t.id===p.id)return back('เป้าหมายออกไปแล้ว');if((t.sh||0)>now)return back(t.n+' มีโล่อยู่');if(now-(p.at||0)<4000)return back('ปืนใหญ่ร้อนอยู่ รอสักครู่');
  p.at=now;t.sh=now+30000;p.hits=(p.hits||0)+1;if(!t.bot)Net.pub('p/'+t.id,{k:'hit',a:m.a,by:p.n});feed(p,`ยิง ${AMMO[m.a][0]} ใส่ ${t.n}`);if(H.auto&&pw(t)!==H.vw&&now-H.vt>5000)town(pw(t),1);H.vt=now;
  setTimeout(()=>{const q=tokPos(t.id)||[innerWidth/2,innerHeight/2],c=AMMO[m.a][2],x0=innerWidth*.06,y0=innerHeight*.9;for(let i=0;i<16;i++)setTimeout(()=>{const u=i/15;Vfx.burst(x0+(q[0]-x0)*u,y0+(q[1]-y0)*u-Math.sin(u*3.14)*innerHeight*.34,['#3a3f55','#ffb01f',c],7,110,26,.7)},i*34);Snd.fx('whoosh');setTimeout(()=>{const q=tokPos(t.id)||[innerWidth/2,innerHeight/2];Vfx.burst(q[0],q[1],[c,'#ffb01f','#ffffff'],90,680,26,1.1,300);for(let i=0;i<3;i++)Vfx.ring(q[0],q[1],[c,'#ffffff','#ffb01f'][i],230,22,.6,i*.1);if(m.a==='thunder')for(let i=0;i<4;i++)Vfx.bolt(q[0]+rnd(160)-80,-10,q[0],q[1],EL[5][1+i%3],.4,i*.08);Vfx.shake(16,420);Vfx.text(q[0],q[1]-60,AMMO[m.a][0]+'!',c,Math.min(80,innerWidth*.055));Snd.fx('boom');const k=H.wk?.[t.id];if(k){if(m.a==='shrink'){k.el.classList.add('mni');setTimeout(()=>k.el.classList.remove('mni'),30000)}if(m.a==='tornado'){const b=ptAt(H.vw,Math.random()*CITY[H.vw].len);k.to=null;k.rest=1;k.x=b[0];k.y=b[1]}k.el.firstElementChild?.animate([{rotate:'0deg',translate:'0 0'},{rotate:'360deg',translate:'0 -70px'},{rotate:'720deg',translate:'0 0'}],800)}},560)},120)}
