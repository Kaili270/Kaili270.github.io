// Animation: how low-temperature thermochronology records the cooling history of a rock.
// Schematic. Change the clocks, the two histories or the wording here.
{
const CLOCKS=[{t:180,n:'Zircon (U–Th)/He',c:'#ff7a3c',d:'#d9541e'},{t:110,n:'Apatite fission track',c:'#f2b872',d:'#b07a1e'},{t:70,n:'Apatite (U–Th)/He',c:'#8fd0d6',d:'#2b7f92'}];
const HIST={
  fast:{label:'Rapid cooling',say:'Ages close together: the rock cooled fast.',p:[[100,250],[57,234],[51,200],[43,52],[36,28],[0,10]]},
  slow:{label:'Slow cooling',say:'Ages far apart: the rock cooled slowly.',p:[[100,250],[75,190],[50,131],[25,70],[0,10]]}};
const GEO=30,SURF=10,PLAY=10000,HOLD=3500;                 // °C per km, surface °C, ms, ms
const host=document.getElementById('cooling');
if(host){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const Y=T=>104+(T-SURF)*1.26,X=t=>66+(100-t)*4.9,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  // smooth, always falling curve through the points (monotone cubic)
  const curve=p=>{const n=p.length,x=p.map(q=>-q[0]),y=p.map(q=>q[1]),d=[],m=[];for(let i=0;i<n-1;i++)d[i]=(y[i+1]-y[i])/(x[i+1]-x[i]);m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
    return t=>{const u=-t;let i=0;while(i<n-2&&u>x[i+1])i++;const h=x[i+1]-x[i],s=cl((u-x[i])/h,0,1),a=s*s,b=a*s;return(2*b-3*a+1)*y[i]+(b-2*a+s)*h*m[i]+(3*a-2*b)*y[i+1]+(b-a)*h*m[i+1]}};
  for(const k in HIST){const h=HIST[k];h.f=curve(h.p);h.age=CLOCKS.map(c=>{let a=0,b=100;for(let i=0;i<40;i++){const m=(a+b)/2;h.f(m)>c.t?b=m:a=m}return(a+b)/2});let d='';for(let t=100;t>=0;t-=.5)d+=(d?'L':'M')+X(t).toFixed(1)+' '+Y(h.f(t)).toFixed(1);h.d=d}
  const ridge=x=>104-34*Math.exp(-(((x-150)/70)**2))-46*Math.exp(-(((x-455)/85)**2))-5*Math.sin(x/17)-3*Math.sin(x/7+1)+((x>270&&x<330)?0:0)+8*Math.exp(-(((x-300)/40)**2));
  let land='M0 420';for(let x=0;x<=600;x+=6)land+=`L${x} ${ridge(x).toFixed(1)}`;land+='L600 420Z';
  const wave=(k)=>{let d='';for(let x=0;x<=600;x+=20)d+=(d?'L':'M')+x+' '+(9*Math.sin(x/95+k*.6)+4*Math.sin(x/41+k)).toFixed(1);return d};
  const root=document.createElement('div');root.className='cool';root.dataset.gen='';
  root.innerHTML=`<div class="pair">
  <svg viewBox="0 0 600 430" role="img" aria-label="A rock rises through the crust as the surface erodes, and cools as it passes three closure temperatures">
    <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c4b5e"/><stop offset=".42" stop-color="#3d4348"/><stop offset=".75" stop-color="#7c3a22"/><stop offset="1" stop-color="#b8481c"/></linearGradient>
    <clipPath id="cc"><path d="${land}"/></clipPath><radialGradient id="ch"><stop offset="0" stop-color="#ff9a56" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a3c" stop-opacity="0"/></radialGradient></defs>
    <g clip-path="url(#cc)"><rect width="600" height="430" fill="url(#cg)"/><g id="cl">${Array.from({length:26},(_,i)=>`<path d="${wave(i)}" transform="translate(0 ${i*28})" fill="none" stroke="#f3ebdd" stroke-opacity="${i%3?'.13':'.3'}" stroke-width="${i%3?1.5:3}"/>`).join('')}</g></g>
    <path d="${land.replace('M0 420L','M').replace('L600 420Z','')}" fill="none" stroke="#0a151b" stroke-width="2.5"/>
    <g id="cs"></g>
    ${CLOCKS.map(c=>`<g><path d="M0 ${Y(c.t)}H600" stroke="${c.c}" stroke-width="2" stroke-dasharray="7 6"/><text x="14" y="${Y(c.t)-9}" style="fill:${c.c}">${c.t} °C</text></g>`).join('')}
    <text x="14" y="${Y(238)}" class="q">Hot crust</text>
    <circle id="cg2" r="46" cx="300" fill="url(#ch)"/><path id="cr" d="M-15 -9L0 -18L15 -9L15 9L0 18L-15 9Z" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>
    <path id="cx" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><text id="ct" text-anchor="start"></text>
  </svg>
  <svg class="paper" viewBox="0 0 600 430" role="img" aria-label="Temperature of the rock through time, with an age where the curve crosses each closure temperature">
    ${CLOCKS.map(c=>`<path d="M0 ${Y(c.t)}H556" stroke="${c.d}" stroke-width="2" stroke-dasharray="7 6" stroke-opacity=".75"/>`).join('')}
    <path d="M66 74V408H556" fill="none" stroke="#0a151b" stroke-opacity=".6" stroke-width="1.5"/>
    <text x="66" y="58" class="q">Temperature of the rock</text>
    ${[100,75,50,25].map(t=>`<text x="${X(t)}" y="427" text-anchor="middle" class="q">${t}</text>`).join('')}<text x="556" y="427" text-anchor="end" class="q">Today</text><text x="${X(87.5)}" y="427" text-anchor="middle" class="q">Ma</text>
    <path id="co" fill="none" stroke="#0a151b" stroke-opacity=".22" stroke-width="3"/><path id="cp" fill="none" stroke="#0a151b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1000"/>
    ${CLOCKS.map((c,i)=>`<g id="ck${i}"><path stroke="${c.d}" stroke-width="1.5" stroke-dasharray="2 4"/><circle r="8" fill="${c.d}" stroke="#f3efe6" stroke-width="2.5"/></g>`).join('')}
    <path id="cj" stroke="#0a151b" stroke-opacity=".7" stroke-width="1.5"/><circle id="cd" r="9" fill="#0a151b"/>
  </svg></div>
  <div class="ages">${CLOCKS.map((c,i)=>`<div style="--a:${c.d}"><span>${c.n}</span><b id="ca${i}"></b></div>`).join('')}</div>
  <div class="run"><div class="pick">${Object.entries(HIST).map(([k,h])=>`<button type="button" data-h="${k}">${h.label}</button>`).join('')}</div><input type="range" min="0" max="1000" value="0" aria-label="Move through time"><p aria-live="polite"></p></div>`;
  const q=s=>root.querySelector(s),rock=q('#cr'),halo=q('#cg2'),lay=q('#cl'),path=q('#cp'),bar=q('input'),say=q('.run p'),dust=q('#cs');
  dust.innerHTML=Array.from({length:16},()=>'<circle r="2.6" fill="#7a5a45"/>').join('');const grains=[...dust.children];
  const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),hue=T=>{const k=cl((T-10)/240,0,1);return`rgb(${k>.5?mix([242,184,114],[255,96,40],(k-.5)*2):mix([143,208,214],[242,184,114],k*2)})`};
  let h='fast',pos=0,run=!calm,hold=0,last=0,seen=false;
  const draw=()=>{
    const H=HIST[h],t=100-pos*100,T=H.f(t),y=Y(T),z=(T-SURF)/GEO,rate=(H.f(Math.min(100,t+1))-H.f(Math.max(0,t-1)))/2;
    lay.setAttribute('transform',`translate(0 ${(104-(8-z)*GEO*1.26).toFixed(1)})`);
    rock.setAttribute('transform',`translate(300 ${y})`);rock.setAttribute('fill',hue(T));halo.setAttribute('cy',y);halo.setAttribute('opacity',cl((T-60)/190,0,1));
    q('#cx').setAttribute('d',`M322 ${y}H600`);q('#ct').textContent=Math.round(T)+' °C';q('#ct').setAttribute('x',328);q('#ct').setAttribute('y',y+(T>40?-10:26));
    path.setAttribute('d',H.d);q('#co').setAttribute('d',H.d);
    let L=0,all=0,px=X(100),py=Y(250);for(let s=99.5;s>=0;s-=.5){const x=X(s),v=Y(H.f(s)),e=Math.hypot(x-px,v-py);all+=e;if(s>=t)L+=e;px=x;py=v}
    path.setAttribute('stroke-dasharray',`${1000*L/all} 2000`);path.setAttribute('visibility',L?'visible':'hidden');
    q('#cd').setAttribute('cx',X(t));q('#cd').setAttribute('cy',y);q('#cj').setAttribute('d',`M0 ${y}H${X(t)}`);
    CLOCKS.forEach((c,i)=>{const a=H.age[i],on=t<=a,g=q('#ck'+i);g.style.opacity=on?1:0;g.children[0].setAttribute('d',`M${X(a)} ${Y(c.t)}V408`);g.children[1].setAttribute('cx',X(a));g.children[1].setAttribute('cy',Y(c.t));
      const b=q('#ca'+i);b.textContent=on?Math.round(a-t)+' Myr':'Not started';b.parentElement.classList.toggle('on',on)});
    grains.forEach((g,i)=>{const side=i%2?1:-1,s=((i*.37+pos*26)%1),x0=side<0?150-(i*13%60):455-(i*11%50)+30,x=x0+side*(20+s*90),r=cl(rate/9,0,1);g.setAttribute('cx',x);g.setAttribute('cy',ridge(cl(x,0,600))-5-4*Math.sin(s*9));g.setAttribute('opacity',pos>0&&pos<1&&(i/16)<.2+r*.8?Math.sin(s*Math.PI)*.9:0)});
    bar.value=pos*1000;bar.style.setProperty('--p',pos*100+'%');say.textContent=pos>=.999?H.say:'';
    root.querySelectorAll('[data-h]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===h));
  };
  const tick=n=>{const dt=Math.min(60,n-last);last=n;
    if(run&&seen&&root.isConnected&&!document.hidden){if(pos<1){pos=Math.min(1,pos+dt/PLAY);hold=n+HOLD;draw()}else if(n>hold){h=h==='fast'?'slow':'fast';pos=0;draw()}}
    requestAnimationFrame(tick)};
  root.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){h=b.dataset.h;pos=calm?1:0;run=!calm;draw()}});
  bar.addEventListener('input',()=>{run=false;pos=bar.value/1000;draw()});
  const mount=()=>{const c=document.getElementById('cooling');if(c&&root.parentElement!==c){c.querySelectorAll('[data-gen]').forEach(e=>e.remove());c.append(root);io.disconnect();io.observe(root)}};
  const io=new IntersectionObserver(x=>{seen=x[x.length-1].isIntersecting},{threshold:.25});
  mount();if(calm)pos=1;draw();requestAnimationFrame(tick);
  if(window.site){const old=site.beds;site.beds=()=>{old();mount()}}
  window.cooling={set:(k,p)=>{h=k;pos=p;run=false;draw()},ages:()=>Object.fromEntries(Object.entries(HIST).map(([k,v])=>[k,v.age]))};
}
}
