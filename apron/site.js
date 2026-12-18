{
  const WA = "27828547468";
  const P = (id,w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const dishes = [
    ["Curries","Mutton, chicken or beef, with fluffy basmati rice or rotis.",9609846,"Favourite","Mutton curry in a copper bowl"],
    ["Biryani","Chicken or lamb, layered with spiced rice and potatoes.",4224314,"Favourite","Chicken biryani on a dark plate"],
    ["Stews","Rich mutton, lamb, beef or chicken stews.",20408440,"","Curry in a bronze pan with spices"],
    ["Roasts","Beef, chicken, lamb or beef fillet, with roast potatoes and veggies.",3659862,"","Plated roast lamb"],
    ["Seafood, pasta and salads","Grilled or curried snoek, hake or red snapper, hearty lasagne, and fresh, well-dressed salads.",12253094,"","A buffet of dishes in chafing dishes"],
    ["Pudding, pastries and tea","Malva pudding, sweet and savoury pastries, and a full tea service.",19287505,"Favourite","A layered dessert in a glass"]
  ];
  const occasions = ["Weddings and nikahs","Janazah meals and prayer meetings","Celebrations and corporate","Family dinners","Eid and religious functions","Other"];
  const faqs = [
    ["Is the food halaal?","Yes. Jessie cooks halaal and caters janazah meals and prayer meetings for the community."],
    ["Do you have a restaurant?","No. The Apron delivers. Jessie cooks in Florida, Roodepoort and brings the food to you."],
    ["Do you deliver to my area?","Jessie caters across Greater Johannesburg, from Sandton all the way to Ennerdale. Send your suburb or venue and she will confirm."],
    ["What is the smallest event you cater?","From an intimate family dinner of eight guests up to weddings and large events."],
    ["Do I need to book ahead?","Yes. Clients book weddings, Eid and December dates first, so send your date the day you set it."],
    ["Will I get a price before I book?","Yes. Jessie confirms the price and payment details once you agree on the menu."]
  ];
  const $ = id => document.getElementById(id);
  $('dishes').innerHTML = dishes.map(([n,d,id,t,alt],i)=>`<article class="dish rv${i%3?' d'+(i%3):''}"><div class="ph"><img src="${P(id,800)}" alt="${alt}" loading="lazy">${t?`<span class="tag">${t}</span>`:''}</div><div class="line"><h3>${n}</h3></div><p>${d}</p></article>`).join('');
  $('chips').innerHTML = occasions.map((t,i)=>`<label><input type="radio" name="occ" value="${t}" ${i===0?'checked':''}>${t}</label>`).join('');
  $('faqList').innerHTML = faqs.map(([q,a])=>`<details class="rv"><summary>${q}</summary><p>${a}</p></details>`).join('');
  $('yr').textContent = new Date().getFullYear();

  // broken image fallback: keep the gradient panel
  document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.style.visibility='hidden'},{once:true}));

  // header
  const hdr=$('hdr'); const onScroll=()=>hdr.classList.toggle('solid',scrollY>60); addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // drawer
  const drawer=$('drawer'), burger=$('burger');
  const nav=o=>{drawer.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
  burger.addEventListener('click',()=>nav(true)); $('close').addEventListener('click',()=>nav(false));
  drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});

  const slides=[...document.querySelectorAll('.slide')], dots=[...document.querySelectorAll('.dot')];
  let cur=0, timer;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go=n=>{cur=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('on',i===cur));dots.forEach((d,i)=>d.setAttribute('aria-current',i===cur))};
  const auto=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>go(cur+1),7000)};
  dots.forEach((d,i)=>d.addEventListener('click',()=>{go(i);auto()}));
  // clips: play only while on screen, honour reduced motion and the viewer's own pause
  document.querySelectorAll('.reel').forEach(r=>{const v=r.querySelector('video.clip'),b=r.querySelector('.clipBtn');if(!v||!b)return;let user=null;
   const set=p=>{b.textContent=p?'Pause':'Play';b.setAttribute('aria-pressed',String(!p))};
   const play=()=>{v.play().then(()=>set(true)).catch(()=>set(false))};
   if(!reduce)new IntersectionObserver(es=>es.forEach(e=>{if(user===false)return;e.isIntersecting?play():v.pause()}),{threshold:.35}).observe(v);
   b.addEventListener('click',()=>{if(v.paused){user=true;play()}else{user=false;v.pause();set(false)}});set(false)});

  $('prev').addEventListener('click',()=>{go(cur-1);auto()}); $('next').addEventListener('click',()=>{go(cur+1);auto()});
  auto();

  // offering cards preselect occasion
  document.querySelectorAll('.card[data-occ]').forEach(c=>c.addEventListener('click',()=>{const r=document.querySelector(`input[name=occ][value="${c.dataset.occ}"]`);if(r)r.checked=true}));

  // form to WhatsApp
  const f=$('f');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const v=id=>$(id).value.trim();
    const miss=['name','date','guests','area'].filter(id=>!v(id));
    if(miss.length){$('err').textContent='Add your name, date, guest count and area.';$(miss[0]).focus();return}
    $('err').textContent='';
    const occ=(f.querySelector('input[name=occ]:checked')||{}).value||'Event';
    const d=new Date(v('date')+'T12:00').toLocaleDateString('en-ZA',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
    const text=`Assalamu alaikum / Hello, I would like a catering quote.\n\nOccasion: ${occ}\nDate: ${d}\nGuests: ${v('guests')}\nArea or venue: ${v('area')}\nName: ${v('name')}`+(v('msg')?`\nNotes: ${v('msg')}`:'')+`\n\n(Sent from The Apron website)`;
    const a=document.createElement('a');a.href=`https://wa.me/${WA}?text=${encodeURIComponent(text)}`;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
    $('outText').textContent=text;$('out').style.display='block';
  });
  $('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('outText').textContent);$('copied').textContent='Copied. Paste it into WhatsApp to 082 854 7468.'}catch{$('copied').textContent='Press and hold the text to copy it.'}});

  // reveal
  const wa=document.querySelector('.wa'), seen={top:true,enquire:false,foot:false};
  const waIO=new IntersectionObserver(es=>{es.forEach(x=>{seen[x.target.dataset.wa]=x.isIntersecting});wa.classList.toggle('show',!seen.top&&!seen.enquire&&!seen.foot)},{threshold:.15});
  [['top',$('top')],['enquire',$('enquire')],['foot',document.querySelector('footer')]].forEach(([k,el])=>{el.dataset.wa=k;waIO.observe(el)});
  try{
    const q=new URLSearchParams(location.search);
    if(q.get('mute')==='1')localStorage.setItem('apron_mute','1');
    if(q.get('mute')==='0')localStorage.removeItem('apron_mute');
    if(!localStorage.getItem('apron_mute')&&!sessionStorage.getItem('apron_seen')){
      sessionStorage.setItem('apron_seen','1');
      fetch('/api/visit',{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({s:q.get('s'),page:location.pathname,referrer:document.referrer})}).catch(()=>{});
    }
  }catch(e){}
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
