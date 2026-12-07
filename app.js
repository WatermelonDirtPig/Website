(() => {
  'use strict';
  const c = window.SITE_CONTENT;
  if (!c) return;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const safeUrl = (value) => { try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : null; } catch { return null; } };
  function link(label, url) { const href = safeUrl(url); if (!href) return null; const a = el('a', '', label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
  document.querySelectorAll('[data-content]').forEach(n => { const value = c[n.dataset.content]; if (typeof value === 'string') n.textContent = value; });
  if ($('#field')) document.title = `${c.name} — Personal research lab`;
  if ($('#year')) $('#year').textContent = new Date().getFullYear();
  (c.interests || []).forEach(i => $('#interest-list')?.append(el('span', '', i)));
  const contacts = $('#contact-actions');
  if (contacts) {
    const email = typeof c.email === 'string' ? c.email.trim() : '';
    const validLinks = (c.links || []).map(x => link(x.label, x.url)).filter(Boolean);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { const a = el('a', '', 'Say hello'); a.href = `mailto:${encodeURIComponent(email).replace(/%40/g, '@')}`; validLinks.unshift(a); }
    if (validLinks.length) contacts.replaceChildren(...validLinks);
  }
  const list = $('#project-list'), dialog = $('#project-dialog');
  let opener = null;
  if (list && dialog) {
    const projects = c.projects || [];
    if (!projects.some(p => p.demo)) $('#sample-notice').hidden = true;
    projects.forEach(p => {
      const b = el('button', 'project-row'); b.type = 'button'; b.setAttribute('aria-haspopup', 'dialog');
      const art = ['network','signal','grid'].includes(p.art) ? p.art : 'network';
      const visual = el('div', `project-art art-${art}`); visual.setAttribute('aria-hidden', 'true');
      const content = el('div', 'project-info');
      const meta = el('div', 'project-meta mono'); meta.append(el('span', '', p.category), el('span', '', p.demo ? 'DEMO' : p.year));
      content.append(meta, el('h3', '', p.title), el('p', '', p.summary));
      const plus = el('span', 'project-plus', '+'); plus.setAttribute('aria-hidden', 'true');
      b.append(visual, content, plus); list.append(b);
      b.addEventListener('click', () => {
        opener = b; $('#dialog-art').className = `dialog-art art-${art}`;
        $('#dialog-category').textContent = `${p.category}${p.demo ? ' / DEMO CONCEPT' : ''}`;
        $('#dialog-title').textContent = p.title; $('#dialog-description').textContent = p.description;
        $('#dialog-tags').replaceChildren(...(p.tags || []).map(t => el('span', '', t)));
        const links = [link('Visit project', p.url), link('View source', p.source)].filter(Boolean);
        $('#dialog-links').replaceChildren(...links);
        if (p.demo) $('#dialog-links').append(el('p', 'demo-label', 'Illustrative project — add your own work.'));
        dialog.showModal(); document.body.classList.add('modal-open');
      });
    });
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
    dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); opener?.focus({ preventScroll: true }); });
  }
  const graph = $('#mind-nodes');
  if (graph) {
    const nodes = (c.nodes || []).filter(n => n.id), edges = (c.edges || []).filter(e => e.length === 2 && e.every(id => nodes.some(n => n.id === id)));
    const buttons = new Map(), lines = [];
    edges.forEach(([a,b]) => { const from = nodes.find(n => n.id === a), to = nodes.find(n => n.id === b); const l = document.createElementNS('http://www.w3.org/2000/svg','line'); l.setAttribute('x1', from.x * 8); l.setAttribute('y1', from.y * 5.4); l.setAttribute('x2', to.x * 8); l.setAttribute('y2', to.y * 5.4); l.classList.add('graph-edge'); $('#mind-lines').append(l); lines.push({a,b,l}); });
    function select(id) {
      const n = nodes.find(n => n.id === id); if (!n) return;
      buttons.forEach((b,key) => b.setAttribute('aria-pressed', String(key === id)));
      lines.forEach(({a,b,l}) => l.classList.toggle('active', a === id || b === id));
      $('#node-category').textContent = n.category; $('#node-title').textContent = n.label; $('#node-description').textContent = n.description;
      const ids = new Set(edges.filter(e => e.includes(id)).flat().filter(x => x !== id));
      $('#node-connections').replaceChildren(...[...ids].map(key => { const target = nodes.find(x => x.id === key); const b = el('button','',target.label); b.type = 'button'; b.addEventListener('click', () => select(key)); return b; }));
    }
    nodes.forEach((n,i) => { const b = el('button', `graph-node${i === 0 ? ' center' : ''}`, n.label); b.type = 'button'; b.style.left = `${n.x}%`; b.style.top = `${n.y}%`; b.setAttribute('aria-pressed','false'); b.addEventListener('click', () => select(n.id)); graph.append(b); buttons.set(n.id,b); });
    if (nodes.length) select(nodes[0].id);
  }

  // Dependency-free, perspective-projected particle sculpture.
  const canvas = $('#field'); if (!canvas) return;
  const ctx = canvas.getContext('2d'); if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motion = !reduced.matches, inView = true, shape = 0, width = 0, height = 0, frame = 0, phase = 0, last = 0, pointer = {x:0,y:0}, target = {x:0,y:0};
  const motionButton = $('#motion-toggle'), shapeButton = $('#shape-toggle');
  function setMotion(value) { motion = value; motionButton.textContent = `Motion: ${motion ? 'on' : 'off'}`; motionButton.setAttribute('aria-pressed', String(motion)); if (motion) schedule(); else draw(); }
  const points = [];
  for(let i=0;i<96;i++) for(let j=0;j<24;j++) points.push({u:i/96*Math.PI*2,v:j/24*Math.PI*2,seed:Math.sin(i*27+j*13)});
  function resize() { width = canvas.clientWidth; height = canvas.clientHeight; const dpr = Math.min(window.devicePixelRatio || 1, 1.7); canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); if (!motion) draw(); }
  function draw() {
    ctx.clearRect(0,0,width,height);
    const mobile = width < 700, radius = mobile ? width * .43 : Math.min(width*.225,height*.38), cx = mobile ? width*.57 : width*.725, cy = mobile ? height*.69 : height*.47;
    const glow = ctx.createRadialGradient(cx,cy,0,cx,cy,radius*1.6); glow.addColorStop(0,'#6653bd12'); glow.addColorStop(.55,'#454aa70b'); glow.addColorStop(1,'#080b1000'); ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
    pointer.x += (target.x-pointer.x)*.035; pointer.y += (target.y-pointer.y)*.035;
    const ay = phase*.16 + pointer.x*.25, ax = -.65 + pointer.y*.2;
    const projected = points.map(({u,v,seed}) => {
      const ripple = .025*Math.sin(u*5+phase*1.3+v*2), r = .7+.28*Math.cos(v)+ripple;
      let x=r*Math.cos(u), y=r*Math.sin(u), z=.28*Math.sin(v);
      if(shape) { const t = v/Math.PI-1, sr=Math.sqrt(Math.max(0,1-t*t)); x=sr*Math.cos(u)*.91; y=sr*Math.sin(u)*.91; z=t*.91; }
      const xx = x*Math.cos(ay)+z*Math.sin(ay), zz=-x*Math.sin(ay)+z*Math.cos(ay);
      const yy=y*Math.cos(ax)-zz*Math.sin(ax), zzz=y*Math.sin(ax)+zz*Math.cos(ax);
      const perspective=3.4/(3.4+zzz), pulse=1+.018*Math.sin(phase+u*3);
      return {x:cx+xx*radius*perspective*pulse,y:cy+yy*radius*perspective*pulse,z:zzz,seed};
    });
    ctx.lineWidth=.45;
    for(let i=0;i<96;i++) for(let j=0;j<24;j++) {
      const a=projected[i*24+j], b=projected[((i+1)%96)*24+j], d=projected[i*24+(j+1)%24];
      const alpha=(1.2-a.z)*.105; ctx.strokeStyle=`rgba(152,149,241,${alpha})`; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); if(i%3===0){ctx.moveTo(a.x,a.y);ctx.lineTo(d.x,d.y);} ctx.stroke();
    }
    for(let k=0;k<projected.length;k++) { const p=projected[k]; const bright=(1.2-p.z)/2.3; ctx.fillStyle=k%79===0?`rgba(198,250,114,${bright+.2})`:`rgba(168,173,255,${bright*.8})`; ctx.beginPath(); ctx.arc(p.x,p.y,k%79===0?2:Math.max(.45,bright*1.3),0,Math.PI*2); ctx.fill(); }
    ctx.strokeStyle='#9caac222'; ctx.lineWidth=.6;
    for(let orbit=0;orbit<2;orbit++) { ctx.beginPath(); ctx.ellipse(cx,cy,radius*(1.23+orbit*.18),radius*(.46+orbit*.07),-.4+orbit*.75,0,Math.PI*2); ctx.stroke(); }
    for(let i=0;i<28;i++){const a=i*2.399+phase*.025,r=radius*(1.32+(i%7)*.12);const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.69;ctx.fillStyle=i%5===0?'#c6fa7290':'#7684aa65';ctx.fillRect(x,y,i%5===0?2:1,i%5===0?2:1);}
  }
  function tick(now) { frame=0; if (!motion || !inView || document.hidden) return; const dt=Math.min((now-last)||16,50); last=now; phase+=dt*.00045; draw(); schedule(); }
  function schedule() { if(!frame && !document.hidden && motion && inView) frame=requestAnimationFrame(tick); }
  motionButton.addEventListener('click',()=>setMotion(!motion));
  shapeButton.addEventListener('click',()=>{shape=1-shape;shapeButton.textContent=`Field: ${shape?'sphere':'torus'}`;if(!motion)draw();});
  window.addEventListener('pointermove',e=>{target={x:e.clientX/window.innerWidth*2-1,y:e.clientY/window.innerHeight*2-1};$('#coord-x').textContent=target.x.toFixed(3);$('#coord-y').textContent=target.y.toFixed(3);if(!motion)draw();},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=0;schedule();}});
  reduced.addEventListener('change',e=>setMotion(!e.matches));
  new IntersectionObserver(entries => { inView = entries[0].isIntersecting; if (inView) { last=0; schedule(); } }).observe(canvas);
  new ResizeObserver(resize).observe(canvas); resize(); draw(); setMotion(motion);
})();
