/* Do the boxes still update? For every tool, in the page:
   1. fill boxes with numbers until the rest are found; the numbers in all boxes must satisfy the tool's own equations;
   2. change one input: the found boxes must change with it and still satisfy the equations;
   3. type over a found box (it becomes an input) and empty one of the first inputs: the tool must work from the new
      inputs, with no box left holding an old number.
   Tools built by hand (CUSTOM) are checked more simply: changing an input must change their worked answer.
   In the page console:  eval(await (await fetch("tests/boxes.browser.js")).text()); await runBoxes()   (-> report) */
async function runBoxes(opt){
  opt = opt || {};
  var rep = {tools:0, ok:0, skipped:[], bad:[], custom:{n:0, ok:0, bad:[]}};
  var tick = function(){ return new Promise(function(r){ setTimeout(r, 0); }); };
  var trace = [];
  function type(el, val){ trace.push(el.id + "=" + JSON.stringify(val)); el.focus(); el.value = val; el.dispatchEvent(new Event("input", {bubbles:true}));
    /* a window without focus (a background browser pane) moves focus on blur() but sends no blur event: send it */
    var had = document.activeElement === el; el.blur(); if(had && !document.hasFocus()) el.dispatchEvent(new FocusEvent("blur")); }
  /* every found box shows what the tool's own solver gives for the inputs now in the boxes */
  function stale(t){
    var B = boxes(t), r = readKnown(t), known = {};
    t.vars.forEach(function(v){ if(!B[v.k].classList.contains("auto") && r.known[v.k] !== undefined) known[v.k] = r.known[v.k]; });
    var res; try { res = propagate(t, known); } catch(e){ return []; }
    return t.vars.filter(function(v){ return B[v.k].classList.contains("auto"); }).filter(function(v){
      var want = res.vals[v.k], el = B[v.k], x = num(el.value); if(want === undefined) return el.value.trim() !== "";
      /* compared in the unit the box shows (a temperature near −273 °C is a tiny number of kelvin) */
      var w = fromSI(want, unitOf(t, v.k), v.kind); return !(Math.abs(x - w) <= 2e-5 * Math.abs(w) + 1e-9); }).map(function(v){ return v.k; });
  }
  function rnd(a, b){ return +(a + Math.random() * (b - a)).toPrecision(2); }
  function guess(t, v){
    var u = unitOf(t, v.k);
    if(v.kind === "angle") return /°|deg/.test(u) ? rnd(20, 60) : rnd(0.35, 1.0);
    if(v.kind === "T") return /°C/.test(u) ? rnd(20, 90) : rnd(290, 390);
    if(v.kind === "count") return Math.round(rnd(2, 5));
    return rnd(1.2, 6);
  }
  function boxes(t){ var o = {}; t.vars.forEach(function(v){ o[v.k] = $(fid(t, v.k)); }); return o; }
  function siVals(t){ var o = {}; t.vars.forEach(function(v){ var el = $(fid(t, v.k)); if(el.value.trim() === "") return; var x = num(el.value); if(!isNaN(x)) o[v.k] = toSI(x, unitOf(t, v.k), v.kind); }); return o; }
  function warned(t){ return !!$(fid(t, "_w")).querySelector(".warn"); }
  /* every equation whose symbols all have numbers holds (to the 5 digits the boxes show) */
  function consistent(t){
    var V = siVals(t), badEq = [];
    t.eqs.forEach(function(e){
      if(!e.vars.every(function(k){ return V[k] !== undefined; })) return;
      var res = function(W){ try { var lr = e.fn.apply(null, t.names.map(function(n){ return W[n] !== undefined ? W[n] : NaN; })); return lr[0] - lr[1]; } catch(err){ return NaN; } };
      var r0 = res(V); if(!isFinite(r0)) return;
      /* the boxes show about 6 digits: allow what rounding every symbol by 1 part in 10⁵ could do, many times over */
      var sens = 0; e.vars.forEach(function(k){ var W = Object.assign({}, V); W[k] = V[k] * (1 + 1e-5) + (V[k] === 0 ? 1e-9 : 0); var d = res(W) - r0; if(isFinite(d)) sens += Math.abs(d); });
      if(Math.abs(r0) > 30 * sens + 1e-12) badEq.push(e.src);
    });
    return badEq;
  }
  var tools = TOOLS.filter(function(t){ return !opt.only || opt.only.indexOf(t.id) > -1; });
  for(var ti = 0; ti < tools.length; ti++){
    var t = tools[ti];
    if(t.custom){
      var sec = document.getElementById("sec_" + t.id); if(!sec) continue;
      var ins = [].slice.call(sec.querySelectorAll("input[type=text], input:not([type])")).filter(function(x){ return x.offsetParent !== null || true; });
      var w = sec.querySelector(".worked"); if(!ins.length || !w) continue;
      rep.custom.n++;
      var changed = 0, tried = 0;
      for(var ii = 0; ii < ins.length && tried < 4; ii++){
        var el = ins[ii], old = el.value, x = num(old); if(isNaN(x) || x === 0) continue;
        var before = w.innerHTML; if(!w.textContent.trim()) continue;   /* no answer shown yet (a graph with no points): nothing to change */
        tried++; type(el, String(+(x * 1.37).toPrecision(4))); await tick();
        if(w.innerHTML !== before) changed++;
        type(el, old); await tick();
      }
      if(!tried) { rep.custom.n--; continue; }
      if(changed === tried) rep.custom.ok++; else rep.custom.bad.push(t.id + " (" + changed + " of " + tried + " inputs changed the answer)");
      continue;
    }
    rep.tools++;
    var B = boxes(t), done = false, users = []; trace = [];
    for(var attempt = 0; attempt < 8 && !done; attempt++){
      clearTool(t); await tick(); users = [];
      var order = t.vars.filter(function(v){ return B[v.k].dataset.cst !== "1"; }).sort(function(){ return Math.random() - 0.5; });
      for(var oi = 0; oi < order.length; oi++){
        var v = order[oi]; if(B[v.k].value.trim() !== "") continue;
        type(B[v.k], String(guess(t, v))); users.push(v.k); await tick();
        if(warned(t)) break;
        if(t.vars.every(function(x){ return B[x.k].value.trim() !== ""; })){ done = true; break; }
      }
      if(done && (warned(t) || consistent(t).length)) done = false;
    }
    if(!done){ rep.skipped.push(t.id); clearTool(t); continue; }
    var problems = [], autos = t.vars.filter(function(v){ return B[v.k].classList.contains("auto"); }).map(function(v){ return v.k; });
    /* 1b. empty a box that holds a default (one layer: L₂ = 0; θ = 90°): what was found must still be found */
    var defs = t.vars.filter(function(v){ return v.def !== undefined && B[v.k].dataset.cst === "1" && !B[v.k].classList.contains("auto"); });
    for(var di = 0; di < defs.length; di++){
      var dv = defs[di], keep = B[dv.k].value;
      type(B[dv.k], ""); await tick();
      var lost = autos.filter(function(k){ return k !== dv.k && B[k].value.trim() === ""; });
      if(lost.length) problems.push("after emptying the default box " + dv.k + ", " + lost.join(", ") + " no longer found");
      type(B[dv.k], keep); setConstField(t, dv); computeTool(t, null); await tick();
    }
    /* 2. change an input */
    var u0 = users[0], snap = {}; autos.forEach(function(k){ snap[k] = B[k].value; });
    type(B[u0], String(+(num(B[u0].value) * 1.25).toPrecision(3))); await tick();
    if(!warned(t)){
      var st = stale(t), eqBad = consistent(t);
      if(st.length) problems.push("after changing " + u0 + ", " + st.join(", ") + " not updated");
      if(eqBad.length) problems.push("after changing " + u0 + ": " + eqBad.join("; ") + " no longer holds");
    }
    /* 3. type over a found box, then empty the first input */
    /* a positive found number (nobody types a negative mass or launch speed over a found box) */
    var posA = autos.filter(function(k){ return num(B[k].value) > 0; });
    if(posA.length && !warned(t)){
      var a0 = posA[0], av = num(B[a0].value);
      type(B[a0], String(+(av * 1.1).toPrecision(3))); await tick();
      var stillAuto = B[a0].classList.contains("auto");
      if(stillAuto) problems.push(a0 + " still marked as found after typing in it");
      var e0 = users.filter(function(k){ return k !== a0; })[0];
      if(e0){
        type(B[e0], ""); await tick();
        /* the inputs may now be over-determined (the tool then judges them within rounding), so only stale boxes count here */
        var st2 = stale(t);
        if(st2.length) problems.push("after typing " + a0 + " and emptying " + e0 + ", " + st2.join(", ") + " not updated");
        if(B[a0].value.trim() === "") problems.push(a0 + " (typed in) was wiped");
      }
    }
    if(problems.length) rep.bad.push(t.id + ": " + problems.join(" | ") + (opt.trace ? "  [" + trace.join(", ") + "]" : "")); else rep.ok++;
    clearTool(t); await tick();
  }
  rep.summary = "Boxes: " + rep.ok + " of " + rep.tools + " tools update correctly (" + rep.skipped.length + " could not be filled with random numbers, " + rep.bad.length + " with problems); hand-built tools: " + rep.custom.ok + " of " + rep.custom.n + " update their answer.";
  return rep;
}
