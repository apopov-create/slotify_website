/* Slotify website · shared behaviour (no dependencies) */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* mobile nav */
const nav=$('#nav'),bg=$('#burger');
if(bg)bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav ul a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

/* filters: [data-filter] buttons inside a group that names its list with data-for */
$$('[data-for]').forEach(gr=>{
  const list=document.getElementById(gr.dataset.for);
  gr.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(!b)return;
    gr.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    list.querySelectorAll('[data-tags]').forEach(it=>it.classList.toggle('hide',!it.dataset.tags.split(' ').includes(b.dataset.f)));
    let k=0;list.querySelectorAll('[data-tags]:not(.hide)').forEach(it=>{it.classList.remove('pop');void it.offsetWidth;it.style.setProperty('--i',k++);it.classList.add('pop')});
  });
});

/* player / operator switch */
$$('[data-mode]').forEach(b=>b.addEventListener('click',()=>{
  const m=b.dataset.mode;$$('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('[data-show]').forEach(el=>el.classList.toggle('hide',el.dataset.show!==m));
}));

/* game sheet dialog */
const gj=$('#games-data'),dlg=$('#gdlg');
if(gj&&dlg){
  const G=JSON.parse(gj.textContent);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-game]');if(!b)return;const g=G[b.dataset.game];if(!g)return;
    dlg.querySelector('img').src='img/'+g.img;dlg.querySelector('.gi').style.setProperty('--img','url(img/'+g.img+')');dlg.querySelector('img').alt=g.n+' key art';
    dlg.querySelector('h3').textContent=g.n;dlg.querySelector('.d').textContent=g.d;dlg.querySelector('.meta').textContent=g.spec;
    dlg.querySelector('.feats').innerHTML='';g.feats.forEach(f=>{const s=document.createElement('span');s.className='chip';s.textContent=f;dlg.querySelector('.feats').appendChild(s)});
    dlg.querySelector('.go').href='[DEMO URL]/'+g.s;
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');const gi=dlg.querySelector('.gi');gi.classList.remove('burst');void gi.offsetWidth;gi.classList.add('burst')});
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.x'))dlg.close()});
}

/* glitch headings: two RGB slices over the real text, firing at random intervals */
document.querySelectorAll('main h1, main h2, .glitch').forEach((el,i)=>{
  if(el.closest('dialog,.gc,.nc')||el.querySelector('[id]'))return;
  const h=el.innerHTML;el.classList.add('glx');
  el.innerHTML='<span class="gm">'+h+'</span><span class="gl1" aria-hidden="true">'+h+'</span><span class="gl2" aria-hidden="true">'+h+'</span>';
  if(el.dataset.gx){el.classList.add('loop');el.style.setProperty('--gd',el.dataset.gx+'s');el.style.setProperty('--gdl','1.2s')}
});
/* section headings glitch once, when they first come into view */
if('IntersectionObserver' in window){const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('fire');gio.unobserve(e.target);setTimeout(()=>e.target.classList.remove('fire'),1200)}}),{threshold:.7});
  document.querySelectorAll('.glx:not(.loop)').forEach(el=>gio.observe(el))}
/* intro: click to skip */
const bootEl=document.querySelector('.boot');if(bootEl)bootEl.addEventListener('click',()=>document.documentElement.classList.remove('booting'));

/* mock forms */
$$('form[data-mock]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();if(!f.checkValidity()){f.reportValidity();return}f.classList.add('sent')}));

/* file drop label */
$$('.drop input[type=file]').forEach(inp=>inp.addEventListener('change',()=>{const n=inp.files[0]?inp.files[0].name:'';inp.closest('.drop').querySelector('b').textContent=n||'Drop your CV here'}));

/* spin icon */
const ICON='<svg viewBox="0 0 40 40" aria-hidden="true"><g class="t"><path d="M31 14a12 12 0 0 0-21-3"/><path d="M31 6v8h-8"/></g><g class="b"><path d="M9 26a12 12 0 0 0 21 3"/><path d="M9 34v-8h8"/></g></svg>';
$$('.spin').forEach(b=>{b.insertAdjacentHTML('afterbegin',ICON)});

/* mini slot */
const reels=$('#reels');
if(reels){
  const mk=$('.nav .mk').outerHTML;
  const SY={w:{h:'<div class="sy wd">'+mk+'</div>',p:20},m:{h:'<div class="sy ms"><svg viewBox="0 0 60 34"><circle cx="30" cy="17" r="17" fill="#FF2D8A"/><path d="M6 14Q30 2 54 14Q53 25 41 24Q35 18 30 20Q25 18 19 24Q7 25 6 14Z" fill="#0E0B1A"/><ellipse cx="19" cy="16" rx="5" ry="3.6" fill="#fff"/><ellipse cx="41" cy="16" rx="5" ry="3.6" fill="#fff"/></svg></div>',p:12},
    a:{h:'<div class="sy" style="color:#FF2D8A">A</div>',p:5},k:{h:'<div class="sy" style="color:#C6FF3D">K</div>',p:4},q:{h:'<div class="sy" style="color:#5EF2FF">Q</div>',p:3},j:{h:'<div class="sy" style="color:#FFB020">J</div>',p:2}};
  const KEYS=['w','m','m','a','a','k','k','q','q','j','j','j'];
  const rnd=()=>KEYS[Math.floor(Math.random()*KEYS.length)];
  const R=[0,1,2,3,4].map(()=>[rnd(),rnd(),rnd()]);
  const cols=R.map(c=>{const d=document.createElement('div');d.className='rl';d.innerHTML='<div class="st">'+c.map(k=>SY[k].h).join('')+'</div>';reels.appendChild(d);return d});
  let bal=1000,busy=false;const bet=1;
  const fmt=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const sb=$('#spinBtn'),box=$('#slot');
  const spin=()=>{if(busy)return;busy=true;bal-=bet;box.classList.remove('won');$('#win').textContent='0.00';$('#bal').textContent=fmt(bal);sb.classList.add('go');
    const fin=R.map(()=>[rnd(),rnd(),rnd()]);
    if(Math.random()<.3){const k=['m','a','k','q','j'][Math.floor(Math.random()*5)];const n=3+Math.floor(Math.random()*2.4);for(let i=0;i<n;i++)fin[i][1]=Math.random()<.15?'w':k}
    let done=0;
    cols.forEach((d,i)=>{const strip=[...R[i]];for(let j=0;j<10+i*4;j++)strip.push(rnd());strip.push(...fin[i]);
      const st=d.firstChild;st.style.transition='none';st.style.transform='none';st.innerHTML=strip.map(k=>SY[k].h).join('');void st.offsetWidth;
      const t=.9+i*.2;st.style.transition='transform '+t+'s cubic-bezier(.22,.9,.3,1.06)';st.style.transform='translateY('+(-(strip.length-3)/strip.length*100)+'%)';
      setTimeout(()=>{R[i]=fin[i];st.style.transition='none';st.style.transform='none';st.innerHTML=fin[i].map(k=>SY[k].h).join('');if(++done===5)settle()},t*1000+40)});
  };
  const settle=()=>{const mid=R.map(c=>c[1]);const base=mid.find(k=>k!=='w')||'w';let n=0;for(const k of mid){if(k===base||k==='w')n++;else break}
    const win=n>=3?bet*SY[base].p*(n-2):0;if(win){bal+=win;$('#win').textContent=fmt(win);box.classList.add('won')}
    $('#bal').textContent=fmt(bal);busy=false;sb.classList.remove('go')};
  sb.addEventListener('click',spin);
}

/* rotating word */
const rw=$('#rword');
if(rw){const W=rw.dataset.words.split(',');let i=0;setInterval(()=>{i=(i+1)%W.length;rw.classList.remove('in');void rw.offsetWidth;rw.textContent=W[i];rw.classList.add('in')},1800)}

/* forge stepper */
const steps=$('#steps');
if(steps){steps.addEventListener('click',e=>{const b=e.target.closest('button[data-step]');if(!b)return;
  steps.querySelectorAll('button[data-step]').forEach(x=>x.setAttribute('aria-selected',x===b));
  $$('[data-panel]').forEach(p=>p.classList.toggle('hide',p.dataset.panel!==b.dataset.step))})}

/* banner studio */
const bs=$('#bstudio');
if(bs){
  const G=JSON.parse($('#games-data').textContent);
  const st={g:'lucha-loca',f:'tile',h:'PLAY NOW',c:'magenta'};
  const C={magenta:['#FF2D8A','#0E0B1A'],lime:['#C6FF3D','#0E0B1A'],ink:['#0E0B1A','#FFFFFF']};
  const F={tile:[1,1,'Lobby tile 1:1',1080,1080],leader:[728,90,'Leaderboard 728×90',728,90],mpu:[300,250,'MPU 300×250',600,500],hero:[16,9,'Hero 16:9',1920,1080],story:[9,16,'Story 9:16',1080,1920]};
  const pv=$('#bprev'),cap=$('#bcap');
  const draw=()=>{const g=G[st.g],f=F[st.f],c=C[st.c];
    pv.className='bprev f-'+st.f;pv.style.setProperty('--bc',c[0]);pv.style.setProperty('--bt',c[1]);pv.style.aspectRatio=f[0]+'/'+f[1];
    pv.querySelector('img').src='img/'+g.img;pv.querySelector('.gn').textContent=g.n;pv.querySelector('.hl').textContent=st.h;cap.textContent=f[2]+' · PNG';};
  bs.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;st[b.dataset.k]=b.dataset.v;
    bs.querySelectorAll('button[data-k="'+b.dataset.k+'"]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  $('#bgame').addEventListener('change',e=>{st.g=e.target.value;draw()});
  draw();
  /* export: draws the banner on a canvas and downloads a PNG (works on the live site) */
  $('#bexport').addEventListener('click',async()=>{
    const g=G[st.g],f=F[st.f],c=C[st.c],W=f[3],H=f[4],cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
    try{await document.fonts.ready}catch(e){}
    const img=new Image();img.src='img/'+g.img;await img.decode().catch(()=>{});
    x.fillStyle=c[0];x.fillRect(0,0,W,H);
    const wide=W/H>2.5,artW=wide?H*1.4:(W/H>1.2?W*.55:W),artH=wide?H:(W/H>1.2?H:H*.62);
    const s=Math.max(artW/img.width,artH/img.height),iw=img.width*s,ih=img.height*s;
    x.save();x.beginPath();x.rect(W-artW,0,artW,artH);x.clip();x.drawImage(img,W-artW+(artW-iw)/2,(artH-ih)/2,iw,ih);x.restore();
    const u=Math.min(W,H),pad=u*.07;x.fillStyle=c[1];x.textBaseline='alphabetic';
    const fs=wide?H*.36:u*.11;x.font='italic 900 '+fs+'px Archivo, sans-serif';
    const tx=pad,ty=wide?H*.62:(W/H>1.2?H*.5:H-pad*2.6);x.fillText(st.h,tx,ty);
    x.font='italic 900 '+fs*.55+'px Archivo, sans-serif';x.fillText(g.n.toUpperCase(),tx,ty+fs*.75);
    x.font='700 '+Math.max(12,u*.032)+'px Inter, sans-serif';x.fillText('18+ · Play responsibly · SLOTIFY',tx,H-pad*.6);
    const a=document.createElement('a');a.download='slotify-'+g.s+'-'+st.f+'.png';a.href=cv.toDataURL('image/png');document.body.appendChild(a);a.click();a.remove();
    $('#bnote').textContent='Exported '+W+'×'+H+' PNG.';
  });
}
}
