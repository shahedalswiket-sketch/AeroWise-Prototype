V.result=()=>{const r=st.res,T=t(),a=st.form.air;
  const pct=r.p,R=risk(pct),lab=[T.ontime,T.mid,T.delayed][R.lvl],tip=[T.oTip,T.mTip,T.dTip][R.lvl];
  const len=Math.PI*90,arc=`<svg class="gauge" viewBox="0 0 220 124"><path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="16" stroke-linecap="round"/><path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(len*pct/100).toFixed(1)} ${len.toFixed(1)}"/></svg>`;
  return{html:header({title:T.resT,sub:st.form.fn+' • '+fmtDate(st.form.date)})+`<div class="body"><div class="stack">
   <div class="card row">${badge(a)}<div style="flex:1"><b>${esc(AIR[a][st.lang])}</b><div class="small muted"><span dir="ltr">${esc(st.form.fn)}</span> • ${esc(route(r.route))}</div></div></div>
   <div class="res" style="background:linear-gradient(155deg,${R.c1},${R.c2} 92%);color:#fff;--rc:${R.c1}"><svg class="star" viewBox="0 0 24 24">${STAR}</svg>
     <span class="st">${ic(R.lvl?'alert':'check')}${lab}</span>
     ${arc}<div class="big">${pct}%</div><div class="cap">${T.prob}</div>
     <div class="scale"><i style="left:${pct}%"></i></div><div class="scale-l"><span>${T.low}</span><span>${T.high}</span></div>
     ${r.delayed?`<div class="dur">${ic('clock')}<div><span>${T.expDur}</span><b>~${r.m} ${T.min}</b></div></div>`:''}
   </div>
   <p class="muted small" style="margin:0;line-height:1.7;text-align:center">${esc(tip)}</p></div></div>
   <div class="foot">${r.delayed?`<button class="btn" data-a="go" data-to="recs">${T.seeAlt}</button><button class="btn out" data-a="again">${T.another}</button>`:`<button class="btn" data-a="again">${T.another}</button><button class="btn sec" data-a="go" data-to="recs">${T.seeOpts}</button>`}</div>`}};
