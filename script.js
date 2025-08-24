/* ======= Utility safe selectors ======= */
const $ = (sel, ctx = document) => (ctx || document).querySelector(sel);
const $$ = (sel, ctx = document) => Array.from((ctx || document).querySelectorAll(sel));

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Age auto (guarded) ---------- */
  try {
    const birthYear = 2010;
    const el = document.getElementById('umur');
    if (el) el.textContent = String(new Date().getFullYear() - birthYear);
  } catch (e) { /* silent error handling */ }

  /* ---------- Typing hero (guarded) ---------- */
  (function typing(){
    const target = document.querySelector('.typing');
    if(!target) return;
    const lines = [
      "Frontend Developer • UI/UX Enthusiast",
      "Competitive MLBB Player • MVP Experience",
      "Pembuat UI rapi & interaktif",
      "Belajar • Bangun • Bagikan"
    ];
    let i = 0, j = 0, deleting = false;
    function step(){
      const text = lines[i] || '';
      if(!deleting){
        j++;
        target.textContent = text.slice(0,j);
        if(j >= text.length){ deleting = true; setTimeout(step, 900); return; }
      } else {
        j--;
        target.textContent = text.slice(0,j);
        if(j <= 0){ deleting = false; i = (i+1)%lines.length; setTimeout(step, 200); return; }
      }
      setTimeout(step, deleting ? 30 : 60);
    }
    step();
  })();

  /* ---------- Particles canvas (guarded) ---------- */
  (function particles(){
    const c = document.getElementById('particles');
    if(!c || !c.getContext) return;
    const ctx = c.getContext('2d');
    let W = innerWidth, H = innerHeight, parts = [];
    function resize(){
      W = c.width = innerWidth; H = c.height = innerHeight;
      const count = Math.max(60, Math.min(220, Math.floor(W * H / 90000)));
      parts = Array.from({length: count}, ()=>({
        x: Math.random()*W, y: Math.random()*H,
        r: Math.random()*1.6 + 0.2,
        vx: (Math.random()-0.5)*0.4, vy: (Math.random()*0.6)+0.02,
        t: Math.random()*Math.PI*2
      }));
    }
    function draw(){
      ctx.clearRect(0,0,W,H);
      parts.forEach(p=>{
        p.x += p.vx; p.y += p.vy; p.t += 0.02;
        if(p.y > H + 10) p.y = -10;
        if(p.x < -10) p.x = W + 10;
        if(p.x > W + 10) p.x = -10;
        const a = 0.12 + 0.5*Math.abs(Math.sin(p.t));
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,75,160,${a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    addEventListener('resize', resize);
    resize(); draw();
  })();

  /* ---------- Reveal on scroll ---------- */
  (function revealOnScroll(){
    const nodes = $$('.reveal');
    if(!nodes.length) return;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          en.target.classList.add('show');
          obs.unobserve(en.target);
        }
      });
    }, {threshold: 0.12});
    nodes.forEach(n=>obs.observe(n));
  })();

  /* ---------- Skill bars fill ---------- */
  (function skillFill(){
    const bars = $$('.bar');
    if(!bars.length) return;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          const span = en.target.querySelector('span');
          if(span){
            const w = en.target.getAttribute('data-percent') || span.style.getPropertyValue('--w') || getComputedStyle(span).getPropertyValue('--w');
            if(w) span.style.width = (w.toString().trim());
            else {
              const head = en.target.previousElementSibling;
              if(head){
                const m = head.textContent.match(/(\d+)%/);
                if(m) span.style.width = m[1] + '%';
              }
            }
          }
          obs.unobserve(en.target);
        }
      });
    }, {threshold: 0.25});
    bars.forEach(b=>obs.observe(b));
  })();

  /* ---------- Awards filter & modal ---------- */
  (function awards(){
    const filters = $$('.filter');
    const grid = document.getElementById('awardsGrid');
    const modal = $('#awardModal');
    const modalBody = $('#modalBody');

    if(filters.length && grid){
      filters.forEach(f=>{
        f.addEventListener('click', ()=>{
          filters.forEach(x=>x.classList.remove('active'));
          f.classList.add('active');
          const filter = f.dataset.filter;
          const items = Array.from(grid.querySelectorAll('.award'));
          items.forEach(it=>{
            const type = it.dataset.type || 'all';
            if(filter === 'all' || filter === type) it.style.display = '';
            else it.style.display = 'none';
          });
        });
      });
    }

    if(grid && modal && modalBody){
      grid.addEventListener('click', (ev)=>{
        const card = ev.target.closest('.award');
        if(!card) return;
        const title = card.querySelector('h4') ? card.querySelector('h4').textContent : 'Penghargaan';
        const meta = card.querySelector('.meta') ? card.querySelector('.meta').textContent : '';
        modalBody.innerHTML = `<h3>${escapeHtml(title)}</h3><p class="small">${escapeHtml(meta)}</p><p>Deskripsi singkat penghargaan, peran, dan tahun. (Placeholder)</p>`;
        modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
      });
      const close = modal.querySelector('.modal-close');
      if(close) close.addEventListener('click', ()=>{ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); });
      modal.addEventListener('click', (ev)=>{ if(ev.target === modal){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }});
    }

    const moreBtn = $('#showMoreAwards');
    if(moreBtn && grid){
      moreBtn.addEventListener('click', ()=>{
        const items = Array.from(grid.querySelectorAll('.award'));
        for(let i=0;i<8 && i<items.length;i++){
          const clone = items[i].cloneNode(true);
          grid.appendChild(clone);
        }
        moreBtn.textContent = 'Sudah ditambah';
        moreBtn.disabled = true;
      });
    }

    function escapeHtml(s){ return String(s).replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
  })();

  /* ---------- Slider (motivasi) ---------- */
  (function slider(){
    const slider = document.getElementById('quoteSlider');
    if(!slider) return;
    const slides = Array.from(slider.querySelectorAll('.slide'));
    const dots = $$('.dot');
    if(!slides.length) return;
    let idx = 0, timer = null;
    function render(){
      slides.forEach((s,i)=> s.style.transform = `translateX(${(i-idx)*100}%)`);
      dots.forEach((d,i)=> d.classList.toggle('active', i===idx));
    }
    function next(){ idx = (idx+1) % slides.length; render(); }
    function start(){ if(!timer) timer = setInterval(next, 3800); }
    function stop(){ if(timer){ clearInterval(timer); timer = null; } }
    slides.forEach((s,i)=> s.style.transform = `translateX(${i*100}%)`);
    dots.forEach(d=> d.addEventListener('click', ()=>{
      stop();
      const n = Number(d.dataset.slide);
      if(!Number.isNaN(n)){ idx = n; render(); start(); }
    }));
    start(); render();
  })();

  /* ---------- Contact form (simulated) ---------- */
  (function contact(){
    const form = $('#contactForm');
    const msg = $('#formMsg');
    if(form){
      form.addEventListener('submit', (ev)=>{
        ev.preventDefault();
        const data = new FormData(form);
        const name = (data.get('name')||'').trim();
        const email = (data.get('email')||'').trim();
        const message = (data.get('message')||'').trim();
        if(!name || !email || !message){
          if(msg) msg.textContent = 'Isi semua kolom sebelum mengirim.';
          return;
        }
        form.reset();
        if(msg) { msg.textContent = 'Pesan terkirim (simulasi). Terima kasih!'; }
      });
    }
    const copyBtn = $('#copyEmail');
    const plain = $('#plainEmail');
    if(copyBtn && plain){
      copyBtn.addEventListener('click', async ()=>{
        try {
          await navigator.clipboard.writeText(plain.textContent.trim());
          if($('#formMsg')) $('#formMsg').textContent = 'Email disalin ke clipboard.';
        } catch(e){
          if($('#formMsg')) $('#formMsg').textContent = 'Gagal menyalin — salin manual.';
        }
      });
    }
  })();

  /* ---------- Mobile menu & smooth anchors ---------- */
  (function nav(){
    const burger = $('.burger');
    const menu = $('#menu');
    if(burger && menu){
      burger.addEventListener('click', ()=>{
        const open = menu.classList.toggle('show');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
    $$('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', (ev)=>{
        const href = a.getAttribute('href');
        if(!href || href === '#') return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if(target){
          ev.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
          if(menu && menu.classList.contains('show')) menu.classList.remove('show');
        }
      });
    });
  })();

  /* ---------- Back to top ---------- */
  (function toTop(){
    const btn = document.getElementById('toTop');
    if(!btn) return;
    window.addEventListener('scroll', ()=> { btn.style.display = (window.scrollY > 600) ? 'block' : 'none'; });
    btn.addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));
  })();

  /* ---------- Download CV placeholder ---------- */
  (function downloadCV(){
    const btn = document.getElementById('downloadCV');
    if(!btn) return;
    btn.addEventListener('click', ()=>{
      const content = `CV - Wahyu Agung Putra Kusuma\nEmail: wahyu@example.com\nSkills: HTML,CSS,JS,UI/UX\nPenghargaan: lihat di portfolio\n(Ini placeholder .txt)`;
      const blob = new Blob([content], {type:'text/plain'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'CV_Wahyu.txt';
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
    });
  })();

  /* ---------- Respect reduced motion ---------- */
  (function respects(){
    try{ if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ document.documentElement.classList.add('reduced-motion'); } }catch(e){}
  })();

}); // DOMContentLoaded end
