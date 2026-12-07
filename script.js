/* ---------- sample dashboard picture (used when an image file is missing) ---------- */
function mock(color){
  const bars=[40,65,50,85,70,95,60].map((h,i)=>`<rect x="${24+i*30}" y="${150-h}" width="20" height="${h}" rx="3" fill="${color}"/>`).join('');
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample dashboard preview">
    <rect width="320" height="180" fill="#F3F6F9"/>
    <rect x="12" y="10" width="92" height="38" rx="6" fill="#fff" stroke="#D5DEE6"/><rect x="20" y="18" width="40" height="5" rx="2" fill="#B8C6D2"/><rect x="20" y="29" width="60" height="10" rx="3" fill="${color}"/>
    <rect x="114" y="10" width="92" height="38" rx="6" fill="#fff" stroke="#D5DEE6"/><rect x="122" y="18" width="40" height="5" rx="2" fill="#B8C6D2"/><rect x="122" y="29" width="50" height="10" rx="3" fill="#0F2D43"/>
    <rect x="216" y="10" width="92" height="38" rx="6" fill="#fff" stroke="#D5DEE6"/><rect x="224" y="18" width="40" height="5" rx="2" fill="#B8C6D2"/><rect x="224" y="29" width="55" height="10" rx="3" fill="#0F2D43"/>
    <rect x="12" y="58" width="230" height="112" rx="6" fill="#fff" stroke="#D5DEE6"/>${bars}
    <polyline points="34,100 64,84 94,92 124,66 154,76 184,52 214,70" fill="none" stroke="#0F2D43" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="252" y="58" width="56" height="112" rx="6" fill="#fff" stroke="#D5DEE6"/><circle cx="280" cy="100" r="18" fill="none" stroke="#D5DEE6" stroke-width="10"/><circle cx="280" cy="100" r="18" fill="none" stroke="${color}" stroke-width="10" stroke-dasharray="70 113" transform="rotate(-90 280 100)"/>
  </svg>`;
}

/* Builds an <img>, or the sample picture if the file fails to load */
function picture(src, color, alt){
  const box=document.createElement('div');
  box.style.cssText='width:100%;height:100%';
  const img=new Image();
  img.alt=alt; img.loading='lazy';
  img.style.cssText='width:100%;height:100%';
  img.onerror=()=>{box.innerHTML=mock(color);};
  img.src=src;
  box.appendChild(img);
  return box;
}

/* ---------- render project cards ---------- */
const list=document.getElementById('projectList');
PROJECTS.forEach((p,i)=>{
  const card=document.createElement('button');
  card.className='project';
  card.dataset.t=p.filter.join(' ');
  card.setAttribute('aria-label','Open details for '+p.title);
  const thumb=document.createElement('div');
  thumb.className='thumb';
  thumb.appendChild(picture(p.images[0],p.color,p.title+' dashboard'));
  const body=document.createElement('div');
  body.className='pbody';
  body.innerHTML=`<h3>${p.title}</h3><p>${p.summary}</p><p class="result">${p.result}</p>
    <div class="tags">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div><span class="more">View dashboard and details</span>`;
  card.append(thumb,body);
  card.addEventListener('click',()=>openModal(i));
  list.appendChild(card);
});

/* ---------- modal with gallery ---------- */
const modal=document.getElementById('modal');
const mBody=document.getElementById('mBody');
function openModal(i){
  const p=PROJECTS[i];
  document.getElementById('mTitle').textContent=p.title;
  mBody.innerHTML=`
    <div class="gallery"><div class="main" id="mMain"></div><div class="thumbs" id="mThumbs"></div></div>
    <div class="dgrid">
      <div><h4>The problem</h4><p>${p.problem}</p></div>
      <div><h4>Tools used</h4><div class="tags" style="padding:0">${p.tools.map(t=>`<span>${t}</span>`).join('')}</div></div>
      <div><h4>What I did</h4><ol>${p.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>
      <div><h4>Key insights</h4><ul>${p.insights.map(s=>`<li>${s}</li>`).join('')}</ul></div>
    </div>
    <div class="dfull"><p class="result" style="margin-bottom:14px">${p.result}</p>
      <a class="btn primary" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a></div>`;
  const main=document.getElementById('mMain'), thumbs=document.getElementById('mThumbs');
  function show(n){
    main.replaceChildren(picture(p.images[n],p.color,p.title+' image '+(n+1)));
    [...thumbs.children].forEach((b,k)=>b.setAttribute('aria-current',k===n));
  }
  p.images.forEach((src,n)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','Show image '+(n+1));
    b.appendChild(picture(src,p.color,''));
    b.addEventListener('click',()=>show(n));
    thumbs.appendChild(b);
  });
  if(p.images.length<2) thumbs.style.display='none';
  show(0);
  modal.showModal();
}
document.getElementById('mClose').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{ if(e.target===modal) modal.close(); });

/* ---------- filters ---------- */
const buttons=document.querySelectorAll('.filters button');
buttons.forEach(b=>b.addEventListener('click',()=>{
  buttons.forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed','true');
  const f=b.dataset.f;
  document.querySelectorAll('.project').forEach(c=>{
    c.hidden=!(f==='all'||c.dataset.t.split(' ').includes(f));
  });
}));

/* ---------- skill meters + year ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.style.width=e.target.dataset.w+'%';io.unobserve(e.target);}
}),{threshold:.4});
document.querySelectorAll('.meter i').forEach(m=>io.observe(m));
document.getElementById('year').textContent=new Date().getFullYear();