/* ---------- ART: pictures drawn with ChatGPT, embedded by build.py ---------- */
const dk=(s,k=.74)=>s.replace(/#[0-9a-f]{6}/gi,h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*k).toString(16).padStart(2,'0')).join(''));
/* map stops in % of the picture: start, 4 platforms, castle */
/* bends of the path between stops */
const mask=(id,c='')=>`<img class="mask ${c}" src="${ART.heroes[id]}" alt="">`;
const boss=w=>`<img class="boss" src="${ART.bosses[w]}" alt="">`;
const scene=w=>`<img class="scene" src="${ART.maps[w]}" alt="">`;
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
