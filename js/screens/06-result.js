V.result=()=>{const r=st.res,T=t(),a=st.form.air;
  const pct=r.p,R=risk(pct),labs=[T.ontime,T.mid,T.delayed],lab=labs[R.lvl],tip=[T.oTip,T.mTip,T.dTip][R.lvl];
  const len=Math.PI*90,arc=`<svg class="gauge" viewBox="0 0 220 124"><path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="16" stroke-linecap="round"/><path id="resArc" d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(len*pct/100).toFixed(1)} ${len.toFixed(1)}"/></svg>`;
  return{html:header({title:T.resT,sub:st.form.fn+' • '+fmtDate(st.form.date)})+`<div class="body"><div class="stack">
   <div class="card row">${badge(a)}<div style="flex:1"><b>${esc(AIR[a][st.lang])}</b><div class="small muted"><span dir="ltr">${esc(st.form.fn)}</span> • ${esc(route(r.route))}</div></div></div>
   <div class="res" id="resBox" style="background:linear-gradient(155deg,${R.c1},${R.c2} 92%);color:#fff;--rc:${R.c1}"><svg class="star" viewBox="0 0 24 24">${STAR}</svg>
     <span class="st" id="resLab">${ic(R.lvl?'alert':'check')}${lab}</span>
     ${arc}<div class="big" id="resPct">${pct}%</div><div class="cap">${T.prob}</div>
     <div class="scale"><i id="resDot" style="left:${pct}%"></i></div><div class="scale-l"><span>${T.low}</span><span>${T.high}</span></div>
     ${r.delayed?`<div class="dur rv" id="resDur">${ic('clock')}<div><span>${T.expDur}</span><b>~${r.m} ${T.min}</b></div></div>`:''}
   </div>
   <p class="muted small rv" id="resTip" style="margin:0;line-height:1.7;text-align:center">${esc(tip)}</p></div></div>
   <div class="foot">${r.delayed?`<button class="btn" data-a="go" data-to="recs">${T.seeAlt}</button><button class="btn out" data-a="again">${T.another}</button>`:`<button class="btn" data-a="again">${T.another}</button><button class="btn sec" data-a="go" data-to="recs">${T.seeOpts}</button>`}</div>`,
   bind:()=>{
     if(r.shown||matchMedia('(prefers-reduced-motion: reduce)').matches){r.shown=true;return}
     r.shown=true;
     const box=$('resBox'),arcEl=$('resArc'),num=$('resPct'),dot=$('resDot'),labEl=$('resLab'),rv=[...document.querySelectorAll('#scr .rv')];
     rv.forEach(el=>{el.style.transition='none';el.classList.add('hide');void el.offsetWidth;el.style.transition=''});
     let lvl=-1;
     const draw=v=>{const k=risk(v);
       box.style.background=`linear-gradient(155deg,${k.c1},${k.c2} 92%)`;box.style.setProperty('--rc',k.c1);
       arcEl.setAttribute('stroke-dasharray',`${(len*v/100).toFixed(1)} ${len.toFixed(1)}`);
       num.textContent=Math.round(v)+'%';dot.style.left=v+'%';
       if(k.lvl!==lvl){lvl=k.lvl;labEl.innerHTML=ic(lvl?'alert':'check')+labs[lvl]}};
     draw(0);
     const dur=1600,t0=performance.now();
     const step=now=>{if(!document.body.contains(box))return;
       const x=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-x,3);draw(pct*e);
       if(x<1)requestAnimationFrame(step);else rv.forEach((el,i)=>setTimeout(()=>el.classList.remove('hide'),i*150))};
     requestAnimationFrame(step);
   }}};
 
