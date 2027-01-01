(function(){
  const L = CFG.labels || {};
  const m = boot();
  const fa = L.fa || ['A','B'], fb = L.fb || ['C','D'], modes = L.modes || ['% of','% share','% change','+/- %'];
  m.innerHTML = `
  <div class="card">
    <div class="seg" id="mode">${modes.map((x,i)=>`<button data-v="${i}" class="${i===0?'on':''}">${esc(x)}</button>`).join('')}</div>
    <div class="row">
      <div class="field"><label id="la">${esc(fa[0])}</label><input type="text" inputmode="decimal" id="a" value="15"></div>
      <div class="field"><label id="lb">${esc(fb[0])}</label><input type="text" inputmode="decimal" id="b" value="200"></div>
    </div>
    <button class="btn grad" id="go">${esc(T('compute'))}</button>
  </div>
  <div class="card">
    <div class="result" id="res"><div class="lbl">${esc(T('result'))}</div><div class="big" id="big">—</div><div class="sub" id="sub"></div></div>
    <div class="note" id="note"></div>
  </div>`;
  let mode = 0;
  const P = v => { const x = parseFloat(String(v).replace(',','.')); return isFinite(x) ? x : NaN; };
  function labelsFor(md){
    const idx = [[0,1],[0,1],[0,1],[0,1]][md];
    $('#la').textContent = fa[md*2] || fa[md] || fa[0];
    $('#lb').textContent = fb[md*2] || fb[md] || fb[0];
    // fa/fb can be arrays of 2*4 labels; fallback handled
    if(fa.length >= 8){ $('#la').textContent = fa[md*2]; $('#lb').textContent = fb[md*2]; }
  }
  $$('#mode button').forEach(b => b.onclick = function(){ $$('#mode button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); mode = +b.dataset.v; if(Array.isArray(fa)&&fa.length>=8){ $('#la').textContent=fa[mode*2]; $('#lb').textContent=fb[mode*2]; } calc(); });
  function calc(){
    const a = P($('#a').value), b = P($('#b').value), big = $('#big'), sub = $('#sub');
    if(!isFinite(a) || !isFinite(b)){ big.textContent = '—'; sub.textContent = T('err'); return; }
    let r, s = '';
    if(mode === 0){ r = a * b / 100; big.innerHTML = num(r, 4) + '<small> · ' + num(a,4) + '%</small>'; s = num(a,4) + '% × ' + num(b,4) + ' = ' + num(r,4); }
    else if(mode === 1){ if(b === 0){ big.textContent='—'; sub.textContent=T('err'); return; } r = a / b * 100; big.innerHTML = num(r, 4) + '<small> %</small>'; s = num(a,4) + ' ÷ ' + num(b,4) + ' × 100 = ' + num(r,4) + '%'; }
    else if(mode === 2){ if(a === 0){ big.textContent='—'; sub.textContent=T('err'); return; } r = (b - a) / Math.abs(a) * 100; big.innerHTML = (r>0?'+':'') + num(r, 4) + '<small> %</small>'; s = '(' + num(b,4) + ' − ' + num(a,4) + ') ÷ ' + num(Math.abs(a),4) + ' × 100'; }
    else { const base = b; r = a >= 0 ? b * (1 + a/100) : b * (1 + a/100); big.innerHTML = num(r, 4); s = num(b,4) + ' × (1 ' + (a>=0?'+ ':'− ') + num(Math.abs(a),4) + ' ÷ 100) = ' + num(r,4); }
    sub.textContent = s;
  }
  $('#go').onclick = calc;
  ['#a','#b'].forEach(s => $(s).addEventListener('input', calc));
  calc();
})();
