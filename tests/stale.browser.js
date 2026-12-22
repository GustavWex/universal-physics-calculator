/* Nothing on the page may be left over from before a change. In the page's console:
     eval(await (await fetch("tests/stale.browser.js")).text()); await runStale()
   Real input and click events are sent; every step compares what the Home page shows with what it should show.
   Questions it adds to the list are deleted again. */
async function runStale(){
  var out = [], ids0 = Q_LIST.map(function(x){ return x.id; });
  var wait = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
  var el = function(id){ return document.getElementById(id); };
  var type = function(id, v){ var e = el(id); e.value = v; e.dispatchEvent(new Event("input", {bubbles:true})); };
  var pick = function(id, v){ var e = el(id); e.value = v; e.dispatchEvent(new Event("change", {bubbles:true})); };
  var tab = function(id){ document.querySelector(".tab[data-panel='" + id + "']").click(); };
  var head = function(){ var h = document.querySelector("#qOut .anshead"); return h ? h.textContent.replace(/\s+/g, " ").trim() : "(none)"; };
  var used = function(){ var h = document.querySelector("#qOut .fchk"); return h ? h.textContent.replace(/\s+/g, " ").trim() : ""; };
  var work = function(){ var h = document.querySelector("#qOut .workbox"); return h ? h.textContent.replace(/\s+/g, " ").trim() : ""; };
  var ok = function(name, cond, got){ out.push([name, !!cond, cond ? "" : String(got === undefined ? "" : got).slice(0, 220)]); };
  var ask = async function(q){ await qNew(); await wait(60); type("qText", q); await wait(450); };
  var KA = "A car starts from rest and accelerates uniformly at 2 m/s^2 for 10 s. How far does it travel?\nA) 25 m\nB) 50 m\nC) 75 m\nD) 100 m\nE) 400 m";
  try {
    await ask(KA);
    ok("plain answer", /\bD\b/.test(head()) && /100/.test(head()), head());
    ok("working shown with the values", /Values used/.test(work()) || /How it was worked out/.test(work()), work());
    tab("kin"); type("ka_v0", "0"); type("ka_a", "2"); type("ka_t", "10"); el("ka__use").click(); await wait(80);
    ok("tool used for the answer", /100/.test(head()) && /override/.test(head()), head());
    tab("kin"); type("ka_t", "5"); await wait(320);
    ok("tool box edited: answer", /25 m/.test(head()) && !/100 m/.test(head()), head());
    ok("tool box edited: working", /25/.test(work()) && !/= 100/.test(work()), work());
    type("ka_t", "20"); tab("home");
    ok("edited, then Home at once", /400/.test(head()), head());
    tab("kin"); type("ka_t", "10"); pick("ka_t_u", "min"); await wait(320);
    ok("unit menu changed", !/100 m\b/.test(head()), head());
    pick("ka_t_u", "s"); await wait(320); ok("unit menu back", /100 m/.test(head()), head());
    type("ka_t", "5"); tab("home"); var un = document.querySelector("#qOut [data-ftool='']"); ok("undo link there", un, head()); if(un) un.click(); await wait(80);
    ok("undo", /100/.test(head()) && !/override/.test(head()), head());
    tab("kin"); type("ka_t", "20"); await wait(320); ok("after undo the tool no longer changes Home", /100/.test(head()) && !/override/.test(head()), head());
    type("ka_t", "5"); el("ka__use").click(); await wait(80); tab("kin"); el("ka__clr").click(); await wait(320);
    ok("tool cleared: back to the app's own answer", /100/.test(head()) && !/override/.test(head()), head());
    type("ka_v0", "0"); type("ka_a", "2"); type("ka_t", "5"); el("ka__use").click(); await wait(80); type("qText", KA.replace("10 s", "5 s")); await wait(450);
    ok("question edited: override gone, new answer", /25 m/.test(head()) && !/override/.test(head()), head());
    /* saved questions: the override and its boxes come back */
    tab("kin"); el("ka__clr").click(); type("ka_v0", "0"); type("ka_a", "2"); type("ka_t", "20"); el("ka__use").click(); await wait(80); await qSaveNow(); var id1 = CUR_Q;
    await ask("A ball of mass 0.5 kg moves at 4 m/s. What is its kinetic energy?\nA) 1 J\nB) 2 J\nC) 4 J\nD) 8 J\nE) 16 J");
    ok("next question: own answer", /\bC\b/.test(head()) && !/override/.test(head()), head());
    ok("next question: tool boxes empty", !el("ka_t").value, el("ka_t").value);
    ok("next question: working is its own", !/400/.test(work()), work());
    await qLoad(id1); await wait(200);
    ok("saved question opened: its override is back", /400/.test(head()) && /override/.test(head()), head());
    ok("saved question opened: its boxes are back", el("ka_t").value === "20", el("ka_t").value);
    tab("kin"); type("ka_t", "10"); await wait(320); ok("opened question: box edit goes through", /100 m/.test(head()), head());
    /* a constant */
    await ask("A stone is dropped from rest and falls for 2.0 s. How far does it fall?\nA) 9.8 m\nB) 16 m\nC) 19.6 m\nD) 39 m\nE) 78 m"); var g0 = el("k_g").value, w0 = work();
    type("k_g", "8"); await wait(400); ok("g changed: working", work() !== w0 && /\bB\b/.test(head()), head() + " | " + work()); type("k_g", g0); await wait(400);
    ok("g back", /\bC\b/.test(head()), head());
    /* Use for the answer on a card */
    await ask(KA); var fb = Array.prototype.filter.call(document.querySelectorAll("#qOut [data-ftool]"), function(b){ return b.getAttribute("data-ftool"); });
    var f2 = fb[fb.length - 1]; if(f2){ var t2 = f2.getAttribute("data-ftool"); f2.click(); await wait(100); ok("card: Use for the answer marks that tool", Q_TOOL === t2 && document.querySelector("#qOut [data-ftool='']"), Q_TOOL);
      document.querySelector("#qOut [data-ftool='']").click(); await wait(100); ok("card: undone", !Q_TOOL && /100/.test(head()), head()); }
    /* values box */
    type("qText", ""); await wait(400); ok("emptied question: no answer left", head() === "(none)" && !work(), head() + work());
  } catch(e){ out.push(["the test itself stopped", false, String(e && e.stack || e).slice(0, 300)]); }
  try { await wait(900); Q_LIST.filter(function(x){ return ids0.indexOf(x.id) < 0; }).map(function(x){ return x.id; }).forEach(qDel); } catch(e){}
  var bad = out.filter(function(r){ return !r[1]; });
  return {summary:(out.length - bad.length) + " of " + out.length + " right", bad:bad};
}
