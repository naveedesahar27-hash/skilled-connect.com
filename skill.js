/* ═══════════════════════ SERVICE DATA ═══════════════════════ */
const services=[
  {title:"Math & Science Tutoring",provider:"Ayesha Khan",category:"Tutoring",location:"Gulshan, Karachi",desc:"Experienced tutor for Class 9–12. Home visits available. 5+ years of teaching experience.",contact:"ayesha@email.com",price:"Rs. 500/hr",priceNum:500,badge:"badge-orange",icon:"📚",color:"#fde8d8",tc:"#e8611a",rating:4.9,reviews:47},
  {title:"Computer Setup & IT Help",provider:"Zain Ahmed",category:"Tech Help",location:"Defence, Lahore",desc:"WiFi setup, software installation, virus removal, laptop repair. Home visits in DHA/Cantt area.",contact:"0312-3456789",price:"Rs. 800/visit",priceNum:800,badge:"badge-blue",icon:"💻",color:"#dbeafe",tc:"#2563eb",rating:4.7,reviews:31},
  {title:"Guitar & Ukulele Lessons",provider:"Omar Mirza",category:"Music",location:"F-6, Islamabad",desc:"Professional guitarist offering beginner to intermediate lessons. Online sessions also available.",contact:"omar.music@gmail.com",price:"Rs. 1000/hr",priceNum:1000,badge:"badge-purple",icon:"🎵",color:"#ede9fe",tc:"#7c3aed",rating:5.0,reviews:28},
  {title:"Home Garden Maintenance",provider:"Bilal Hussain",category:"Gardening",location:"Model Town, Lahore",desc:"Plant care, lawn mowing, seasonal planting, garden design. Affordable weekly packages available.",contact:"0322-9876543",price:"Rs. 1500/day",priceNum:1500,badge:"badge-green",icon:"🌿",color:"#e8f5ee",tc:"#3a7c5c",rating:4.8,reviews:19},
  {title:"House Cleaning Service",provider:"Sana Farooq",category:"Cleaning",location:"PECHS, Karachi",desc:"Deep cleaning, regular home cleaning, office cleaning. Brings her own supplies. Trusted.",contact:"sana.clean@gmail.com",price:"Rs. 1200/session",priceNum:1200,badge:"badge-orange",icon:"🧹",color:"#fde8d8",tc:"#e8611a",rating:4.6,reviews:52},
  {title:"Plumbing & Small Repairs",provider:"Usman Tariq",category:"Home Repair",location:"G-11, Islamabad",desc:"Tap fixing, pipe leakage, bathroom fittings. Fast response within 2 hours. 10 years experience.",contact:"0301-1122334",price:"Rs. 600 onward",priceNum:600,badge:"badge-blue",icon:"🔧",color:"#dbeafe",tc:"#2563eb",rating:4.5,reviews:63},
  {title:"Home Cooking Tiffin Service",provider:"Rubina Bibi",category:"Cooking",location:"Saddar, Rawalpindi",desc:"Homemade desi food tiffin for students and working people. Lunch + dinner. Hygienic and tasty.",contact:"rubina.tiffin@gmail.com",price:"Rs. 300/meal",priceNum:300,badge:"badge-green",icon:"🍳",color:"#e8f5ee",tc:"#3a7c5c",rating:4.9,reviews:88},
  {title:"English Language Tutoring",provider:"Fatima Rizvi",category:"Tutoring",location:"Johar Town, Lahore",desc:"IELTS prep, spoken English, grammar coaching. Online and in-person. Helped 200+ students.",contact:"fatima.english@gmail.com",price:"Rs. 600/hr",priceNum:600,badge:"badge-purple",icon:"📖",color:"#ede9fe",tc:"#7c3aed",rating:4.9,reviews:112},
];
services.forEach((s,i)=>{ s.cpid='SKC-'+String(1001+i).padStart(4,'0'); });

let activeFilter='All';

/* ═══════════════════════ PAGE NAVIGATION ═══════════════════════ */
const pages=['home','browse','post','about','faq','contact','legal'];
function goPage(id){
  pages.forEach(p=>{
    const el=document.getElementById('page-'+p);
    if(el) el.classList.toggle('active',p===id);
  });
  document.querySelectorAll('.nav-links a[data-page]').forEach(a=>{
    a.classList.toggle('active',a.dataset.page===id);
  });
  window.scrollTo({top:0,behavior:'smooth'});
  if(id==='browse') renderCards(services);
  if(id==='legal') buildCPIDTable();
  closeMenu();
}

/* ═══════════════════════ RENDER CARDS ═══════════════════════ */
function renderCards(list){
  const grid=document.getElementById('servicesGrid');
  const noRes=document.getElementById('noResults');
  const count=document.getElementById('resultsCount');
  grid.innerHTML='';
  if(!list||list.length===0){noRes.style.display='block';count.textContent='';return;}
  noRes.style.display='none';
  count.textContent=list.length+' service'+(list.length!==1?'s':'')+' found';
  list.forEach((s,i)=>{
    const stars='★'.repeat(Math.round(s.rating||0))+'☆'.repeat(5-Math.round(s.rating||0));
    const card=document.createElement('div');
    card.className='service-card';
    card.setAttribute('role','listitem');
    card.setAttribute('tabindex','0');
    card.innerHTML=`
      <div class="card-cpid">${s.cpid}</div>
      <div class="card-top">
        <div class="card-avatar" style="background:${s.color};color:${s.tc};">${s.icon}</div>
        <span class="card-badge ${s.badge}">${s.category}</span>
      </div>
      <div class="card-title">${s.title}</div>
      <div class="card-provider">👤 ${s.provider}</div>
      <div class="card-rating"><span class="stars-s">${stars}</span><span class="rating-v">${s.rating||'New'} ${s.reviews?'('+s.reviews+')':''}</span></div>
      <div class="card-desc">${s.desc}</div>
      <div class="card-pla-tag">✅ PLA-Accepted · EULA Governed</div>
      <div class="card-footer">
        <div><div class="card-loc">📍 ${s.location}</div><div class="card-price">${s.price}</div></div>
        <button class="card-contact" onclick="openModal(${services.indexOf(s)})">Contact →</button>
      </div>`;
    card.addEventListener('keydown',e=>{if(e.key==='Enter')openModal(services.indexOf(s));});
    grid.appendChild(card);
    setTimeout(()=>card.classList.add('visible'),i*65);
  });
  const lc=document.getElementById('liveCount');
  if(lc) lc.textContent=services.length;
}

function filterChip(el,cat){
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active'); activeFilter=cat; applyFilters();
}
function filterCategory(cat){
  activeFilter=cat;
  document.querySelectorAll('#filterChips .chip').forEach(c=>{
    c.classList.toggle('active',c.textContent.trim().includes(cat)||(cat==='All'&&c.textContent.trim()==='All'));
  });
  applyFilters();
}
function applyFilters(){
  const q=(document.getElementById('searchInput')||{}).value||'';
  const ql=q.toLowerCase().trim();
  const priceF=(document.getElementById('priceFilter')||{}).value||'';
  const sortF=(document.getElementById('sortFilter')||{}).value||'';
  let list=services.filter(s=>{
    const mc=activeFilter==='All'||s.category===activeFilter;
    const mq=!ql||s.title.toLowerCase().includes(ql)||s.location.toLowerCase().includes(ql)||s.provider.toLowerCase().includes(ql)||s.desc.toLowerCase().includes(ql);
    let mp=true;
    if(priceF==='free') mp=s.price.toLowerCase().includes('free');
    else if(priceF==='low') mp=s.priceNum<600;
    else if(priceF==='mid') mp=s.priceNum>=600&&s.priceNum<=1000;
    else if(priceF==='high') mp=s.priceNum>1000;
    return mc&&mq&&mp;
  });
  if(sortF==='rating') list=[...list].sort((a,b)=>(b.rating||0)-(a.rating||0));
  else if(sortF==='price_asc') list=[...list].sort((a,b)=>a.priceNum-b.priceNum);
  else if(sortF==='price_desc') list=[...list].sort((a,b)=>b.priceNum-a.priceNum);
  renderCards(list);
}
function clearFilters(){
  activeFilter='All';
  document.querySelectorAll('#filterChips .chip').forEach((c,i)=>c.classList.toggle('active',i===0));
  document.getElementById('searchInput').value='';
  document.getElementById('priceFilter').value='';
  document.getElementById('sortFilter').value='';
  renderCards(services);
}

/* ═══════════════════════ MODAL ═══════════════════════ */
function openModal(i){
  const s=services[i];
  document.getElementById('modal_title').textContent=s.title;
  document.getElementById('modal_sub').textContent=s.category+' · '+s.location;
  document.getElementById('modal_cpid').textContent='CPID: '+s.cpid+' · PLA v1.4 Accepted';
  document.getElementById('modal_name').textContent=s.provider;
  document.getElementById('modal_loc').textContent=s.location;
  document.getElementById('modal_contact').textContent=s.contact;
  document.getElementById('modal_price').textContent=s.price;
  const stars='★'.repeat(Math.round(s.rating||0))+'☆'.repeat(5-Math.round(s.rating||0));
  document.getElementById('modal_rating').textContent=s.rating?stars+' '+s.rating+' ('+s.reviews+' reviews)':'New listing';
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(e){
  if(!e||e.target===document.getElementById('modalOverlay'))
    document.getElementById('modalOverlay').classList.remove('open');
}

/* ═══════════════════════ FORM ═══════════════════════ */
function checkFormReady(){
  document.getElementById('formSubmitBtn').classList.toggle('ready',document.getElementById('f_pla').checked);
}
function validateField(id){
  const el=document.getElementById(id);
  const v=el.tagName==='SELECT'?el.value!=='':el.value.trim()!=='';
  el.classList.toggle('err',!v); return v;
}
function submitForm(){
  const fields=['f_name','f_contact','f_title','f_cat','f_loc','f_desc'];
  if(!fields.map(validateField).every(Boolean)){showToast('Please fill in all required fields');return;}
  const n=document.getElementById('f_name').value.trim();
  const newCPID='SKC-'+String(1000+services.length+1).padStart(4,'0');
  services.unshift({
    title:document.getElementById('f_title').value.trim(),
    provider:n,category:document.getElementById('f_cat').value,
    location:document.getElementById('f_loc').value.trim(),
    desc:document.getElementById('f_desc').value.trim(),
    contact:document.getElementById('f_contact').value.trim(),
    price:document.getElementById('f_price').value.trim()||'Negotiable',
    priceNum:0,badge:'badge-orange',icon:'🌟',color:'#fde8d8',tc:'#e8611a',
    rating:null,reviews:0,cpid:newCPID
  });
  document.getElementById('serviceForm').style.display='none';
  document.getElementById('cpidDisplay').textContent='🏷️ Your CPID: '+newCPID+' — '+document.getElementById('f_title').value.trim();
  document.getElementById('formSuccess').style.display='block';
  showToast('✅ Service posted! CPID: '+newCPID);
}
function resetForm(){
  document.getElementById('serviceForm').style.display='grid';
  document.getElementById('formSuccess').style.display='none';
  ['f_name','f_contact','f_title','f_loc','f_price','f_desc'].forEach(id=>{
    const el=document.getElementById(id); el.value=''; el.classList.remove('err');
  });
  document.getElementById('f_cat').value='';
  document.getElementById('f_pla').checked=false;
  document.getElementById('formSubmitBtn').classList.remove('ready');
}

/* ═══════════════════════ FAQ DATA ═══════════════════════ */
const faqs=[
  {q:"Is SkillConnect free to use?",a:"Yes, 100% free. There are no fees to list a service, no commission on earnings, and no subscription charges. SkillConnect is a community platform built for accessibility.",cat:"general"},
  {q:"How do I post a service?",a:"Click 'Post a Service' in the navigation. Fill in your details, accept the Platform Listing Agreement (PLA v1.4), and your service will go live instantly with a unique CPID assigned.",cat:"posting"},
  {q:"What is a CPID?",a:"CPID stands for Consumer Product Identification code (format: SKC-XXXX). Every listing gets a unique, permanent CPID for traceability, accountability, and dispute resolution. See the CPID Framework in the Legal Hub for full details.",cat:"cpid"},
  {q:"What is the EULA?",a:"The End User License Agreement (EULA v2.1) governs your use of the SkillConnect platform. It covers your rights, restrictions, data handling, warranties, and liability. You're not blocked from the site — it's accessible in the Legal Hub anytime.",cat:"legal"},
  {q:"What is the PLA?",a:"The Platform Listing Agreement (PLA v1.4) is specifically for service providers. By posting a service, you agree that your listing is accurate, lawful, and complies with the PLA's standards. It's available to read before you check the acceptance box.",cat:"legal"},
  {q:"Does SkillConnect guarantee service quality?",a:"No. SkillConnect is a marketplace facilitator only. We do not guarantee the quality, safety, or outcome of any service. See the Warranty & Guarantee Disclaimer in the Legal Hub. We strongly encourage users to verify provider credentials independently.",cat:"legal"},
  {q:"What does ISO/IEC 27001 mean for my data?",a:"ISO/IEC 27001:2022 is an international information security standard. Aligning with it means we follow best practices for data minimisation, access controls, and user privacy. We do not sell your data and handle it per our Privacy Policy.",cat:"privacy"},
  {q:"How can I report a fraudulent listing?",a:"Email report@skillconnect.pk with the CPID of the listing (visible on the listing card, format: SKC-XXXX). Include a description of the issue. We aim to review reports within 48 hours.",cat:"general"},
  {q:"Can I remove my listing?",a:"Yes. Email support@skillconnect.pk with your name and CPID. We will remove your listing and delete your data within 30 days, per our Privacy Policy and PDPA rights.",cat:"posting"},
  {q:"Why do you need my contact info?",a:"Your contact information (email or phone) is displayed publicly on your listing so potential clients can reach you directly. It is not used for marketing. See Privacy Policy §1 for full details on what we collect and why.",cat:"privacy"},
  {q:"What standards does SkillConnect follow?",a:"We align with: ISO/IEC 27001:2022 (data security), ISO 9001:2015 (quality), IEEE 2510-2018 (platform standards), WCAG 2.1 AA (accessibility), ISO/IEC 25010:2011 (software quality), and PDPA (data protection law). Full mapping is in the Legal Hub → ISO/IEEE Standards tab.",cat:"legal"},
  {q:"What do I do if a provider doesn't show up or is unprofessional?",a:"First, try to resolve directly with the provider. If that fails, email report@skillconnect.pk referencing the CPID. While SkillConnect cannot guarantee service outcomes (see Warranty Disclaimer), we will investigate and may remove the listing.",cat:"general"},
];
let faqActiveCat='all';
function buildFAQ(list){
  const container=document.getElementById('faqItems');
  container.innerHTML='';
  if(!list.length){container.innerHTML='<p style="text-align:center;color:var(--mid);padding:30px;">No questions match your search.</p>';return;}
  list.forEach((f,i)=>{
    const item=document.createElement('div');
    item.className='faq-item';
    const tagLabel={general:'General',legal:'Legal',posting:'Posting',cpid:'CPID',privacy:'Privacy'}[f.cat]||f.cat;
    item.innerHTML=`<div class="faq-q" onclick="toggleFAQ(this)"><span>${f.q}<span class="faq-tag">${tagLabel}</span></span><span class="faq-arrow">▼</span></div><div class="faq-a">${f.a}</div>`;
    container.appendChild(item);
  });
}
function toggleFAQ(el){
  const a=el.nextElementSibling;
  el.classList.toggle('open'); a.classList.toggle('open');
}
function filterFAQ(){
  const q=(document.getElementById('faqSearch').value||'').toLowerCase();
  const list=faqs.filter(f=>(faqActiveCat==='all'||f.cat===faqActiveCat)&&(!q||f.q.toLowerCase().includes(q)||f.a.toLowerCase().includes(q)));
  buildFAQ(list);
}
function filterFAQCat(el,cat){
  document.querySelectorAll('#faqCats .chip').forEach(c=>c.classList.remove('active'));
  el.classList.add('active'); faqActiveCat=cat; filterFAQ();
}

/* ═══════════════════════ CONTACT FORM ═══════════════════════ */
function submitContact(){
  const name=document.getElementById('cf_name').value.trim();
  const email=document.getElementById('cf_email').value.trim();
  const subject=document.getElementById('cf_subject').value;
  const msg=document.getElementById('cf_msg').value.trim();
  if(!name||!email||!subject||!msg){showToast('Please fill in all required fields');return;}
  showToast('✅ Message sent! We\'ll respond within 1–2 business days.');
  ['cf_name','cf_email','cf_cpid','cf_msg'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('cf_subject').value='';
}

/* ═══════════════════════ LEGAL TABS ═══════════════════════ */
function switchTab(id){
  document.querySelectorAll('.legal-tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.ltab').forEach(t=>t.classList.remove('active'));
  const tab=document.getElementById('tab-'+id);
  const btn=document.querySelector(`.ltab[onclick="switchTab('${id}')"]`);
  if(tab) tab.classList.add('active');
  if(btn) btn.classList.add('active');
}

/* ═══════════════════════ CPID TABLE ═══════════════════════ */
function buildCPIDTable(){
  const tbody=document.getElementById('cpidTable');
  if(!tbody) return;
  tbody.innerHTML='';
  services.forEach((s,i)=>{
    const tr=document.createElement('tr');
    tr.style.cssText='border-bottom:1px solid var(--border);'+(i%2?'background:var(--warm);':'');
    tr.innerHTML=`<td style="padding:9px 14px;font-weight:700;color:var(--blue);font-family:monospace;">${s.cpid}</td><td style="padding:9px 14px;">${s.title}</td><td style="padding:9px 14px;">${s.provider}</td><td style="padding:9px 14px;">${s.category}</td><td style="padding:9px 14px;"><span style="background:#e8f5ee;color:#3a7c5c;padding:3px 8px;border-radius:5px;font-size:0.7rem;font-weight:700;">Active</span></td>`;
    tbody.appendChild(tr);
  });
}

/* ═══════════════════════ COOKIES ═══════════════════════ */
function acceptCookies(type){
  document.getElementById('cookieBanner').style.transform='translateY(100%)';
  setTimeout(()=>document.getElementById('cookieBanner').style.display='none',400);
  showToast(type==='all'?'Cookie preferences saved (All)':'Cookie preferences saved (Essential only)');
  localStorage.setItem('sc_cookies',type);
}

/* ═══════════════════════ DARK MODE ═══════════════════════ */
function toggleDark(){
  const isDark=document.documentElement.getAttribute('data-theme')==='dark';
  document.documentElement.setAttribute('data-theme',isDark?'':'dark');
  document.querySelector('.icon-btn').textContent=isDark?'🌙':'☀️';
}

/* ═══════════════════════ MOBILE MENU ═══════════════════════ */
function toggleMenu(){
  const m=document.getElementById('mobileMenu'),b=document.getElementById('hamburger');
  const open=m.classList.toggle('open');
  b.classList.toggle('open',open); b.setAttribute('aria-expanded',open);
}
function closeMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ═══════════════════════ TOAST ═══════════════════════ */
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(window._tt);
  window._tt=setTimeout(()=>t.classList.remove('show'),3200);
}

/* ═══════════════════════ SCROLL REVEAL ═══════════════════════ */
const revealObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

/* ═══════════════════════ KEYBOARD ESC ═══════════════════════ */
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

/* ═══════════════════════ INIT ═══════════════════════ */
buildFAQ(faqs);
// Show cookie banner after 1s if not previously accepted
setTimeout(()=>{
  if(!localStorage.getItem('sc_cookies'))
    document.getElementById('cookieBanner').classList.add('show');
},1000);
