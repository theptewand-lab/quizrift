/* ---------- START ---------- */
addEventListener('click',e=>{const b=e.target.closest('[data-mute]');if(!b)return;Snd.on=!Snd.on;Snd.set();b.textContent=Snd.on?'เสียง':'ปิดเสียง';b.setAttribute('aria-pressed',Snd.on)});
function landing(){world(0);nav(location.pathname+location.search);app.innerHTML=`<div class="land"><div><h1>QUIZRIFT</h1><h2 class="by">by Teacher Athens</h2><h2 class="sub">เล่นเกมเพื่อการเรียนรู้</h2><p>GLITCH จอมป่วนแอบขโมยแกนพลังของหกโลกไปซ่อน เลือกฮีโร่ เดินสำรวจแผนที่ ทำเควสให้ครบ แล้วล้มบอสไปชิงคืนมา</p><div class="cast">${Object.keys(CH).map(k=>mask(k)).join('')}</div></div><div class="panel"><h2>นักเรียน</h2><input id="lc" class="code" inputmode="numeric" maxlength="6" placeholder="รหัสห้อง" aria-label="รหัสห้อง"><button id="lj">เข้าห้อง</button><h2 style="margin-top:14px">ครู</h2><button id="lh" style="background:#fff;color:#111">สร้างห้องเกม</button></div><p class="credit">${CREDIT}</p></div>`;
  $('#lj').onclick=()=>joinView($('#lc').value.trim());$('#lh').onclick=setup}
addEventListener('beforeunload',e=>{if(G&&G.phase==='play')e.preventDefault()});
{const h=location.hash.match(/^#r(\d{6})$/);h?joinView(h[1]):landing()}
