/* ---------- SOUND: all music and effects are synthesised here, no audio files ---------- */
const mf=m=>440*2**((m-69)/12);
/* root, bpm, chords [offset, minor?], melody in eighths (semitones over root, _ = rest), lead wave, kick/snare/hat in 16ths, ambience */
const SONG={
title:{r:55,b:126,c:[[0,1],[8,0],[3,0],[10,0]],m:'12 _ 7 12 15 _ 14 12 15 _ 12 15 20 _ 19 15 19 _ 15 19 22 _ 20 19 17 _ 14 17 22 _ _ _',c2:[[8,0],[10,0],[0,1],[7,0]],m2:'8 _ 7 8 12 _ 8 _ 10 _ 8 10 14 _ 10 _ 15 _ 12 _ 7 12 15 _ 14 _ 11 _ 7 _ 11 14',w:'square',k:'x..x..x.x..x..x.',s:'....x.......x.xx',h:'x.x.x.x.x.x.x.x.'},
lobby:{r:60,b:116,c:[[0,0],[9,1],[5,0],[7,0]],m:'0 4 7 4 12 _ 9 7 9 _ 7 4 7 _ _ 4 5 9 12 9 14 12 9 _ 11 _ 7 9 11 14 _ _',c2:[[5,0],[7,0],[4,1],[9,1]],m2:'9 _ 12 _ 17 _ 16 14 11 _ 14 _ 19 _ 17 16 16 _ 14 11 7 _ 11 14 12 _ _ 9 12 16 12 _',w:'square',k:'x...x...x...x.x.',s:'....x.......x...',h:'..x...x...x...x.'},
0:{r:57,b:138,c:[[0,1],[0,1],[8,0],[10,0]],m:'0 _ 0 3 5 _ 3 0 7 _ 5 3 0 _ -2 _ 8 _ 7 8 10 _ 8 7 5 _ 7 5 3 2 0 _',w:'sawtooth',k:'x..x..x.x..x..x.',s:'....x..x....x.xx',h:'x.x.x.x.x.x.x.x.',a:'fire'},
1:{r:65,b:92,c:[[0,0],[2,0],[9,1],[7,0]],m:'7 _ 11 _ 12 _ 11 7 6 _ 9 _ 14 _ _ 11 9 _ 12 _ 16 _ 14 12 11 _ 7 _ 14 _ _ _',w:'sine',k:'x.......x..x....',s:'............x...',h:'....x.......x...',a:'water'},
2:{r:55,b:108,c:[[0,0],[5,0],[0,0],[7,0]],m:'12 _ 7 12 16 14 12 _ 9 _ 12 9 17 16 14 _ 12 7 4 7 12 _ 16 _ 14 11 7 11 14 _ _ _',w:'triangle',k:'x...x..xx...x...',s:'..x...x...x...x.',h:'x..xx..xx..xx..x',a:'earth'},
3:{r:62,b:126,c:[[0,0],[7,0],[9,1],[5,0]],m:'12 _ 14 16 19 _ 16 14 14 _ 11 14 19 _ _ _ 21 19 16 _ 12 14 16 _ 17 _ 16 14 12 _ 9 _',w:'triangle',k:'x...x...x...x...',s:'....x.......x..x',h:'..x...x...x.x.x.',a:'wind'},
4:{r:64,b:98,c:[[0,1],[8,0],[3,0],[10,0]],m:'12 _ 15 _ 19 _ 15 _ 20 19 15 _ 12 _ _ _ 15 _ 19 _ 22 _ 19 _ 17 _ 14 _ 10 _ _ _',w:'sine',k:'x.......x.......',s:'........x.......',h:'x...x...x...x...',a:'ice'},
5:{r:60,b:132,c:[[0,1],[8,0],[5,1],[7,0]],m:'0 12 0 15 0 12 10 7 8 12 8 15 20 19 15 12 5 12 5 8 17 15 12 8 7 11 14 17 19 17 14 11',w:'square',k:'x...x...x...x...',s:'....x.......x...',h:'x.xxx.xxx.xxx.xx',a:'tech'},
6:{r:62,b:120,c:[[0,0],[5,0],[7,0],[0,0]],m:'12 _ 12 14 16 _ 14 12 17 _ 16 17 21 _ _ 17 19 17 16 14 11 _ 14 _ 12 _ 16 19 24 _ _ _',c2:[[9,1],[5,0],[0,0],[7,0]],m2:'21 _ 19 _ 16 _ 12 16 17 _ 16 _ 14 12 9 _ 16 _ 19 _ 24 _ 19 16 19 _ 17 16 14 _ 11 14',w:'triangle',k:'x..x..x.x..x..x.',s:'....x..x....x.xx',h:'x.xxx.xxx.xxx.xx',a:'water'},
end:{r:60,b:124,c:[[0,0],[5,0],[7,0],[0,0]],m:'12 12 12 _ 16 _ 19 _ 17 17 17 _ 21 _ 24 _ 23 _ 19 _ 14 16 17 19 24 _ 19 16 12 _ _ _',w:'square',k:'x...x...x...x...',s:'....x.......x.xx',h:'x.x.x.x.x.x.x.x.'}};
const Snd={on:true,mu:true,vo:true,c:null,song:null,mode:'map',hurry:0,last:{},
  init(c){this.c=c;const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=8;const out=c.createGain();out.gain.value=1.7;cp.connect(out).connect(c.destination);
    const bus=v=>{const g=c.createGain();g.gain.value=v;g.connect(cp);return g};this.fxb=bus(1);this.mb=bus(this.mu?.5:0);
    const n=c.sampleRate*1.4,ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}const rv=c.createConvolver();rv.buffer=ir;this.rv=c.createGain();this.rv.gain.value=.22;this.rv.connect(rv).connect(cp);
    const N=c.sampleRate*2;this.ns=c.createBuffer(1,N,c.sampleRate);const d=this.ns.getChannelData(0);for(let i=0;i<N;i++)d[i]=Math.random()*2-1},
  wake(){try{if(!this.c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.init(new A())}if(this.c.state!=='running')this.c.resume()}catch{}},
  /* one note: f Hz, t start offset, d seconds, w wave, v volume, to glide target, wet reverb, at attack */
  n(f,t=0,d=.15,w='square',v=.1,to=0,wet=0,at=.004,bus){const c=this.c,o=c.createOscillator(),g=c.createGain(),T=(bus?0:c.currentTime)+t;o.type=w;o.frequency.setValueAtTime(f,T);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+at);g.gain.exponentialRampToValueAtTime(.0001,T+Math.max(d,at+.02));o.connect(g).connect(bus||this.fxb);if(wet)g.connect(this.rv);o.start(T);o.stop(T+Math.max(d,at+.02)+.03)},
  /* filtered noise */
  z(t=0,d=.2,f=1000,v=.2,to=0,type='bandpass',q=1,wet=0,at=.004,bus){const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),T=(bus?0:c.currentTime)+t;s.buffer=this.ns;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,T);if(to)b.frequency.exponentialRampToValueAtTime(to,T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+at);g.gain.exponentialRampToValueAtTime(.0001,T+Math.max(d,at+.02));s.connect(b).connect(g).connect(bus||this.fxb);if(wet)g.connect(this.rv);s.start(T,Math.random());s.stop(T+Math.max(d,at+.02)+.03)},
  arp(a,gap=.07,d=.2,w='triangle',v=.14,wet=1){a.forEach((m,i)=>this.n(mf(m),i*gap,d,w,v,0,wet))},
  fx(k,x=0){if(!this.on||!this.c||this.c.state==='suspended')return;const T=this.c.currentTime;if(T-(this.last[k]??-9)<(GAP[k]??.05))return;this.last[k]=T;FX[k]?.call(this,x)},
  play(id,mode='map'){this.mode=mode;this.hurry=0;if(this.song===id)return;this.song=id;this.i=0;if(this.c)this.nt=this.c.currentTime+.12;this.iv??=setInterval(()=>this.tick(),60)},
  tick(){if(!this.c||this.song==null||this.c.state!=='running')return;if(!this.nt||this.nt<this.c.currentTime-.5)this.nt=this.c.currentTime+.05;while(this.nt<this.c.currentTime+.22){this.step(this.nt,this.i++);this.nt+=15/SONG[this.song].b/(this.hurry?1.22:1)}},
  step(t,i){const S=SONG[this.song],b=this.mb,q=this.mode==='q',f=this.mode==='act',s=i%16,bar=(i>>4)%4,B=S.m2&&(i>>6)&1,[o,mi]=(B?S.c2:S.c)[bar],R=S.r+o,ch=[0,mi?3:4,7,12],e=15/S.b;
    if(S.k[s]==='x'&&!(q&&s%8)){this.n(150,t,.16,'sine',f?.5:.38,42,0,.002,b)}
    if(S.s[s]==='x'&&!q||f&&s%8===4){this.z(t,.12,1900,.16,0,'bandpass',.7,0,.002,b);this.n(210,t,.08,'triangle',.12,120,0,.002,b)}
    if(S.h[s]==='x'||(f||this.hurry)&&s%2===0)this.z(t,.035,8500,q?.045:.07,0,'highpass',1,0,.002,b);
    if(s%4===0||f&&s%2===0)this.n(mf(R-24+(s===12?7:0)),t,e*(f?1.7:3.2),'triangle',.27,0,0,.006,b);
    if(s===0&&!q)ch.slice(0,3).forEach(k=>this.n(mf(R+k),t,e*15,'sine',.045,0,1,.15,b));
    if(q){if(s%2===0)this.n(mf(R+ch[(i>>1)%4]),t,e*1.6,'triangle',.075,0,0,.004,b)}
    else{if(s%2===0)this.n(mf(R+12+ch[(i>>1)%4]),t,e*1.4,'sine',.05,0,1,.004,b);
      if(s%2===0){const M=(B?S.mb??=S.m2.split(' '):S.ml??=S.m.split(' '))[(i>>1)%32];if(M!=='_')this.n(mf(S.r+12+ +M),t,e*2.4,S.w,{square:.045,sawtooth:.05,triangle:.12,sine:.12}[S.w],0,1,.008,b)}}
    if(i%8===0&&Math.random()<.6)AMB[S.a]?.call(this,t,b)},
  say(txt,cut,force){try{if(!(this.vo||force)||!this.on&&!force||!window.speechSynthesis)return false;const u=new SpeechSynthesisUtterance(txt.replace(/_{2,}/g,' blank ')),th=/[ก-๙]/.test(txt);u.lang=th?'th-TH':'en-US';const v=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').startsWith(th?'th':'en-US'));u.voice=v.find(x=>/Samantha|Google US|Natural|Aria|Kanya/i.test(x.name))||v[0]||null;u.rate=.96;u.pitch=1.08;if(cut)speechSynthesis.cancel();u.onstart=()=>this.duck(.16);u.onend=u.onerror=()=>this.duck(.5);speechSynthesis.speak(u);return true}catch{return false}},
  duck(v){if(this.c&&this.mb)this.mb.gain.setTargetAtTime(this.on&&this.mu?v:0,this.c.currentTime,.12)},
  set(){this.duck(.5);if(!this.vo||!this.on)try{speechSynthesis.cancel()}catch{}store.set('snd',[this.on,this.mu,this.vo])}};
const AMB={
fire(t,b){for(let k=0;k<4;k++)this.z(t+Math.random()*.5,.03,2500+Math.random()*3000,.05,0,'bandpass',3,0,.002,b)},
water(t,b){for(let k=0;k<3;k++){const f=300+Math.random()*500;this.n(f,t+k*.09,.09,'sine',.05,f*2.1,1,.004,b)}},
earth(t,b){const f=2100+Math.random()*900;for(let k=0;k<3;k++)this.n(f,t+k*.1,.06,'sine',.02,f*1.35,1,.004,b)},
wind(t,b){this.z(t,1.1,500,.06,1500,'bandpass',2,0,.4,b)},
ice(t,b){for(let k=0;k<3;k++)this.n(mf(96+[0,3,7,10][rnd(4)]),t+k*.12,.5,'sine',.018,0,1,.004,b)},
tech(t,b){for(let k=0;k<4;k++)this.n(600+rnd(8)*220,t+k*.05,.03,'square',.012,0,0,.002,b)}};
const GAP={boom:.09,slash:.06,zap:.06,step:.09,hit:.07,lock:.04,shield:.12,heal:.15,steal:.15,charge:.15,gift:.12,join:.05,thaw:.3,tick:.4};
const FX={
click(){this.n(720,0,.05,'square',.05,980)},
join(){const m=72+[0,2,4,7,9,12][rnd(6)];this.arp([m,m+7],.07,.16,'triangle',.15)},
leave(){this.n(500,0,.25,'triangle',.12,180)},
start(){this.z(0,.9,300,.3,5000,'bandpass',1,1,.7);this.arp([60,64,67,72,76,79],.09,.35,'square',.09)},
whoosh(){this.z(0,.7,250,.35,3800,'bandpass',1.4,1,.35)},
roar(w){const b=[70,55,45,320,190,95][w]||70;if(w===3||w===4){this.n(b*3,0,.7,'sawtooth',.13,b*5,1,.05);this.n(b*3.6,.35,.7,'triangle',.16,b*2,1)}else if(w===5){for(let k=0;k<9;k++)this.n([95,190,60,240,120][k%5],k*.08,.08,'square',.13,0,1);this.n(1400,.7,.4,'sawtooth',.07,90,1)}else{this.n(b*1.7,0,1.2,'sawtooth',.28,b*.7,1,.12);this.n(b*2.03,.04,1.1,'square',.12,b*.8,0,.12);this.z(0,1.2,380,.35,120,'lowpass',2,1,.15)}},
question(){this.arp([67,72,79],.08,.28,'triangle',.17);this.z(0,.25,900,.12,4000)},
lock(n){this.n(mf(72+Math.min(24,n%25)),0,.09,'triangle',.13);this.n(mf(84+Math.min(24,n%25)),.03,.06,'sine',.07)},
mine(){this.n(620,0,.07,'triangle',.16,900);this.n(930,.07,.12,'triangle',.14)},
tick(left){this.n(left<=1?1320:left<=3?1040:880,0,.09,'square',.11);this.n(62,0,.16,'sine',.4,40)},
timeup(){this.n(196,0,.5,'sawtooth',.13,180,1);this.n(147,.05,.6,'square',.1,130,1)},
good(){this.arp([72,76,79,84],.075,.28,'triangle',.18);this.arp([84,88,91],.09,.2,'sine',.07);for(let k=0;k<6;k++)this.n(2200+rnd(2200),.3+k*.05,.09,'sine',.035,0,1)},
bad(){this.n(233,0,.22,'square',.1,210);this.n(196,.2,.22,'square',.1,175);this.n(165,.4,.45,'square',.1,120,1)},
hit(){this.n(210,0,.16,'square',.2,48);this.z(0,.13,1700,.32,300,'bandpass',.8);this.n(95,0,.2,'sine',.35,40)},
crit(){FX.hit.call(this);this.z(.03,.5,5000,.25,400,'bandpass',1,1);this.n(900,.02,.3,'sawtooth',.1,70,1)},
shield(){this.n(520,0,.4,'sine',.16,780,1);this.n(1040,.02,.45,'triangle',.08,1560,1);this.z(0,.2,3500,.09)},
heal(){this.arp([76,79,83,88],.06,.3,'sine',.12)},
steal(){this.n(1200,0,.16,'triangle',.14,400);this.arp([96,91,96],.05,.07,'square',.06,0)},
charge(){this.n(110,0,.5,'sawtooth',.13,880,1,.2)},
step(){this.z(0,.05,420+rnd(260),.17,0,'lowpass',1);this.n(150+rnd(60),0,.05,'sine',.12,80)},
gift(){this.arp([79,84,88,91],.05,.2,'square',.065);this.n(2600,.2,.25,'sine',.05,0,1)},
castle(){this.arp([72,72,72,79,76,79,84],.1,.25,'square',.085)},
unlock(){this.z(0,.08,2600,.25);this.n(300,.05,.12,'square',.12,620);this.arp([76,83,88],.08,.35,'triangle',.13)},
locked(){this.n(170,0,.1,'square',.11);this.n(150,.11,.14,'square',.11)},
freeze(){for(let k=0;k<8;k++)this.n(3200-k*260,k*.035,.12,'triangle',.08,0,1);this.z(0,.5,6000,.18,1500,'highpass',1,1)},
thaw(){for(let k=0;k<6;k++)this.n(500+k*230,k*.05,.1,'sine',.11,0,1);this.z(0,.15,4000,.2)},
wind(){this.z(0,1.3,300,.4,2600,'bandpass',2.5,1,.5);this.arp([79,81,84,86],.08,.3,'sine',.08)},
hurt(){this.n(330,0,.3,'sawtooth',.13,80);this.z(0,.25,900,.25,150,'lowpass')},
fall(){this.n(520,0,.9,'triangle',.18,60,1);this.z(.85,.3,300,.35,80,'lowpass')},
up(){this.arp([60,67,72,79],.08,.25,'square',.09)},
glitch(){for(let k=0;k<11;k++)this.n([90,1800,240,3200,60,900][k%6]+rnd(200),k*.035,.03,'square',.1);this.z(0,.3,5000,.22,300,'bandpass',2,1);this.z(.16,.12,900,.25,7000,'bandpass',4,1)},
alarm(){for(let k=0;k<4;k++){this.n(660,k*.3,.15,'square',.12);this.n(880,k*.3+.15,.15,'square',.12)}},
healall(){this.arp([60,64,67,72,76,79,84,88],.07,.4,'sine',.16);this.arp([72,76,79,84],.14,.5,'triangle',.08);this.z(.1,.8,2500,.08,9000,'bandpass',1.5,1)},
dbl(){this.n(70,0,.6,'sawtooth',.16,900,1,.3);[76,83,76,83,88,95].forEach((m,i)=>this.n(mf(m),.3+i*.08,.2,'square',.09,0,1));this.z(.3,.5,8000,.12,5000,'highpass',1,1)},
power(){this.n(80,0,.8,'sawtooth',.16,1300,1,.3);this.arp([72,79,84],.09,.3,'square',.09)},
pause(){this.arp([79,72],.12,.15,'triangle',.14)},
dead(){for(let k=0;k<7;k++){this.z(k*.14,.35,900-k*90,.4,90,'lowpass',1,1);this.n(180-k*14,k*.14,.25,'square',.12,40)}this.n(1500,.2,1.3,'triangle',.12,60,1)},
win(){[[72,76,79],[72,76,79],[72,76,79],[77,81,84],[79,83,86],[84,88,91]].forEach((c,i)=>c.forEach(m=>this.n(mf(m),[0,.14,.28,.42,.7,.98][i],[.12,.12,.12,.26,.26,1][i],'square',.055,0,1)));this.n(mf(36),.98,1,'triangle',.3);FX.cheer.call(this)},
dash(){this.z(0,.28,700,.3,4200,'bandpass',1.2,1,.03);this.n(260,0,.2,'triangle',.1,900)},
slash(){this.z(0,.16,5200,.34,900,'bandpass',1.3,1);this.n(1500,0,.12,'sawtooth',.045,260)},
boom(){this.z(0,.55,900,.5,60,'lowpass',1,1);this.n(110,0,.45,'sine',.55,30)},
zap(){this.n(1900,0,.1,'sawtooth',.09,140);this.z(0,.09,6500,.2,0,'highpass')},
wave(){this.z(0,1.2,250,.5,2200,'lowpass',1,1,.5)},
win1(){this.arp([67,72,76,79,84],.08,.3,'square',.09);this.z(.3,.6,5000,.08,0,'highpass',1,1)},
cheer(){this.z(.5,2.6,1300,.2,900,'bandpass',.5,1,.6);for(let k=0;k<34;k++)this.z(.5+Math.random()*2,.03,1200+rnd(1800),.13,0,'bandpass',1.2)},
lose(){[67,66,65,64].forEach((m,i)=>this.n(mf(m),i*.32,i<3?.28:1.1,'sawtooth',.11,i<3?0:mf(61),1,.02))},
drum(){for(let k=0;k<22;k++)this.z(k*.06,.07,1700,.08+k*.009,0,'bandpass',.8);this.z(1.35,1,6000,.3,3000,'highpass',.7,1)},
/* one ultimate sound for each hero, after a shared rise */
ult(u){this.z(0,.35,200,.35,6000,'bandpass',1,1,.3);this.n(65,0,.4,'sawtooth',.2,500,0,.25);const t=.36;({
blaze(){for(let k=0;k<5;k++){this.n(120+k*20,t+k*.13,.14,'sine',.5,45);this.z(t+k*.13,.3,700+k*300,.35,150,'lowpass',1,1)}},
ember(){[64,67,71,76,79,83,88].forEach((m,i)=>this.n(mf(m),t+i*.07,.5,'sawtooth',.06,0,1));this.z(t,1.1,500,.25,3500,'bandpass',1,1,.5)},
marina(){this.z(t,1.4,300,.45,1800,'lowpass',1,1,.5);for(let k=0;k<14;k++){const f=300+rnd(700);this.n(f,t+k*.08,.1,'sine',.1,f*2,1)}},
kraken(){this.n(140,t,.5,'sawtooth',.25,40,1);for(let k=0;k<4;k++)this.z(t+.2+k*.12,.18,600,.4,120,'lowpass',4,1)},
terra(){[55,62,67,71,74].forEach(m=>this.n(mf(m),t,1.3,'triangle',.12,0,1,.2));for(let k=0;k<5;k++)this.n(2000+k*320,t+.3+k*.08,.12,'sine',.05,0,1)},
boulder(){for(let k=0;k<3;k++){this.n(90,t+k*.22,.3,'sine',.6,28);this.z(t+k*.22,.4,500,.5,70,'lowpass',1,1)}},
zephyr(){this.z(t,.9,400,.45,4200,'bandpass',3,1,.4);[96,100,103,108,103,100].forEach((m,i)=>this.n(mf(m),t+.4+i*.06,.08,'square',.05,0,1))},
gale(){this.z(t,.5,400,.4,3500,'bandpass',2.5,1,.2);this.z(t+.5,.6,500,.45,5000,'bandpass',2.5,1,.2);this.n(1200,t+.5,.4,'sawtooth',.08,200,1)},
frost(){for(let k=0;k<6;k++)this.n(1500-k*90,t+k*(.08+k*.025),.05,'square',.11);this.n(2400,t+.95,.8,'sine',.1,0,1)},
aurora(){[72,76,79,83,86,91,95].forEach((m,i)=>this.n(mf(m),t+i*.09,1,'sine',.09,0,1,.05))},
volt(){for(let k=0;k<14;k++)this.n([220,1760,440,990,1320][k%5],t+k*.055,.05,'square',.1);this.z(t+.7,.4,5000,.25,500,'bandpass',1,1)},
champ(){for(let k=0;k<8;k++){this.n(k===7?80:190+k*22,t+k*.11+(k===7?.2:0),.14,'sine',.5,40);this.z(t+k*.11,.08,1500+k*300,.3,300,'bandpass',1,1)}},
astra(){for(let k=0;k<9;k++){const f=2600-k*140;this.n(f,t+k*.11,.3,'triangle',.08,f/5,1);this.z(t+.2+k*.11,.18,900,.2,120,'lowpass',1,1)}},
tempo(){[60,64,67,72,76,79,84,88].forEach((m,i)=>{this.n(mf(m),t+i*.12,.6,'triangle',.14,0,1);this.n(mf(m-12),t+i*.12,.3,'square',.04)})},
shade(){this.n(110,t,1.1,'sine',.3,55,1);[69,72,76,75,81].forEach((m,i)=>{this.n(mf(m),t+.3+i*.12,.16,'triangle',.12,0,1);this.z(t+.3+i*.12,.09,6500,.26,1500,'bandpass',3,1)});this.z(t+1,.4,3500,.4,120,'lowpass',1,1)},
cocoa(){[72,76,79,84,79,84,88,91].forEach((m,i)=>this.n(mf(m),t+i*.09,.16,'square',.07,0,1));this.n(1400,t+.8,.35,'sine',.16,120,1);this.n(75,t+1.12,.4,'sine',.6,30);this.z(t+1.12,.4,700,.4,90,'lowpass',1,1)},
skye(){this.n(300,t,.3,'triangle',.14,1800,1);for(let k=0;k<12;k++)this.z(t+.3+k*.06,.07,5200-k*180,.22,900,'bandpass',4,1)},
nova(){this.n(400,t,.6,'triangle',.16,3200,1);this.n(3200,t+.6,.6,'triangle',.14,400,1);this.z(t+.58,.2,6000,.3,0,'highpass',1,1)}}[u]||(()=>{})).call(this)}};
{const v=(()=>{try{return JSON.parse(localStorage.getItem('lastcore.snd'))}catch{return null}})();if(Array.isArray(v))[Snd.on,Snd.mu,Snd.vo]=v;
addEventListener('pointerdown',()=>Snd.wake(),{capture:true});addEventListener('keydown',()=>Snd.wake(),{capture:true});
addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.dataset.a&&!b.dataset.i&&!b.dataset.k&&!b.classList.contains('hugeb'))Snd.fx('click')},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!G)Snd.c?.suspend();else Snd.wake()})}
