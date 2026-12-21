/* The whole workflow in the real page, one representative question per kind of input a question needs:
   paste the exam text (as copied from the PDF), check which figure tool the banner opens, enter the figure
   the way a student would (values box, graph reader, describe panel, drawing board with pointer events,
   picking readings of broken math), press Done, and compare the answer at the top with the exam key.
   Run it in the page (the dev server serves this folder):
     eval(await (await fetch("tests/workflow.browser.js")).text()); await runWorkflow()
   It returns one row per question and logs a table. */
(function(){
  var wait = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
  var EX = JSON.parse(document.getElementById("examData").textContent);
  var Q = function(id, n){ return EX.filter(function(e){ return e.id === id; })[0].questions.filter(function(q){ return q.n === n; })[0]; };
  var fire = function(el, type){ el.dispatchEvent(new Event(type, {bubbles:true})); };
  var set = function(id, v){ var el = document.getElementById(id); el.value = v; fire(el, "input"); fire(el, "change"); };
  function reset(){
    if(typeof qClear === "function"){ CUR_Q = null; qClear(); }
    var q = document.getElementById("qText"); q.value = ""; document.getElementById("symIn").value = ""; fire(document.getElementById("symIn"), "input");
    GRAPH_FEED = null; DESC_FEED = null; DRAW_FEED = null; MATH_KEEP = {}; FIG_LASTQ = null;
    var c = document.getElementById("dr_clear"); if(c) c.click();
    ["gr_pts", "gr_lab", "gr_pu", "gr_vu"].forEach(function(k){ var e = document.getElementById(k); if(e){ e.value = ""; fire(e, "input"); } });
    GRAPH_FEED = null; DESC_FEED = null; DRAW_FEED = null; runQuestion();
  }
  async function paste(raw){
    var q = document.getElementById("qText"); q.focus(); var dt = new DataTransfer(); dt.setData("text/plain", raw);
    q.dispatchEvent(new ClipboardEvent("paste", {clipboardData:dt, bubbles:true, cancelable:true})); await wait(700);
  }
  function banner(){
    var nf = document.querySelector("#qFig .needfig"); if(!nf) return "none";
    if(/previous question/.test(nf.innerText)) return "previous"; if(/data table/.test(nf.innerText)) return "table";
    if(document.getElementById("symIn").classList.contains("want")) return "values";
    var p = document.querySelector("#qFig [data-figpick].pri"); return p ? p.getAttribute("data-figpick") : "ask";
  }
  function answer(){ var h = document.querySelector("#qOut .anshead"); if(!h) return ""; var L = []; h.innerText.replace(/(?:^|\s|·)([A-Z])\)/g, function(m0, l){ L.push(l); return m0; }); return L.join(""); }
  async function pick(tool){ var b = document.querySelector("#qFig [data-figpick='" + tool + "']"); if(b) b.click(); await wait(300); }
  async function done(id){ var b = document.querySelector("[data-figdone='" + id + "']"); if(b) b.click(); await wait(600); }
  /* drawing board: grid position (x, y up) to a pointer event on the board */
  function board(){
    var svg = document.getElementById("dr_svg"); svg.setPointerCapture = function(){};
    var at = function(gx, gy){ var p = svg.createSVGPoint(); p.x = 320 + 40 * gx; p.y = 200 - 40 * gy; var s = p.matrixTransform(svg.getScreenCTM()); return {clientX:s.x, clientY:s.y}; };
    var ev = function(type, gx, gy){ var a = at(gx, gy), el = document.elementFromPoint(a.clientX, a.clientY) || svg; el.dispatchEvent(new PointerEvent(type, Object.assign({bubbles:true, pointerId:1, isPrimary:true}, a))); };
    var tool = function(n){ document.querySelector("#dr_tools [data-dt='" + n + "']").click(); };
    return {
      click:function(gx, gy){ ev("pointerdown", gx, gy); ev("pointerup", gx, gy); },
      drag:function(x1, y1, x2, y2){ ev("pointerdown", x1, y1); ev("pointermove", x2, y2); ev("pointerup", x2, y2); },
      arrow:function(gx, gy, a, L){ var r = a * Math.PI / 180; this.drag(gx, gy, gx + L * Math.cos(r), gy + L * Math.sin(r)); },
      tool:tool, kind:function(k){ set("dr_p_kind", k); },
      /* wait until the board stands still: on a busy machine the page can still be moving after a fixed 0.3 s */
      show:async function(){ svg.scrollIntoView({block:"center", behavior:"instant"}); await wait(300); for(var i = 0, y = null; i < 30; i++){ var t = svg.getBoundingClientRect().top; if(t === y) break; y = t; await wait(150); } }
    };
  }
  var CASES = [
    {group:"text only", id:"2025-06", n:4, banner:["none"]},
    {group:"text, broken math", id:"2024-12", n:3, banner:["none"], run:async function(){
      for(var k = 0; k < 8; k++){ var b = document.querySelector("#qVals .mfix [data-mc='0']"); if(!b) break; b.click(); await wait(300); } }},
    {group:"values in the figure", id:"2025-06", n:10, banner:["values"], run:async function(){ set("symIn", "R = 1.00 m, m = 1.00 kg, v = 10.0 m/s"); await wait(700); }},
    {group:"data table in the figure", id:"2026-06", n:6, banner:["table"], run:async function(){ set("symIn", "l = [0.25, 0.50, 0.75, 1.0], T = [1.04, 1.43, 1.74, 2.01]"); await wait(700); }},
    {group:"graph", id:"2024-12", n:14, banner:["graph"], run:async function(){ set("gr_k", "pV"); set("gr_lab", "ABCD"); set("gr_pts", "2, 4\n6, 5\n6, 3\n2, 2"); await wait(700); }},
    {group:"graph, wording gives no clue", id:"2025-06", n:9, banner:["ask"], run:async function(){ await pick("graph"); set("gr_k", "vt"); set("gr_pts", "0, 0\n1, 1.2\n2.5, 1.8\n5, 2\n24.5, 0"); await wait(700); }},
    {group:"follow-on question (pV)", id:"2017-08", n:14, banner:["previous"], run:async function(){
      reset(); await paste(Q("2017-08", 13).text + "\n" + Q("2017-08", 14).text); set("gr_k", "pV"); set("gr_lab", "abcd"); set("gr_pu", "kPa"); set("gr_vu", "L");
      set("gr_pts", "1.0, 300\n1.5, 300\n2.52, 178.6\n2.52, 64.3"); await wait(700); }},
    {group:"describe: option graphs", id:"2024-12", n:5, banner:["figdesc"], run:async function(){
      ["1, -1", "2, 1", "1, 2", "-2, -1", "-1, -2", "-1, 1"].forEach(function(v, i){ if(i) document.querySelector("#fdp_form [data-fdadd]").click(); set("fdp_r_" + "ABCDEF"[i], v); });
      await done("fdp_use"); }},
    {group:"describe: orbit", id:"2024-12", n:9, banner:["figdesc"], run:async function(){ set("fdp_p", "D"); await done("fdp_use"); }},
    {group:"draw: charges and arrows", id:"2025-06", n:21, banner:["figdraw"], run:async function(){
      var B = board(); await B.show(); B.tool("charge"); B.click(0.5, 0); B.kind("electron"); B.click(-3.5, -3.5); B.kind("proton"); B.click(-3.5, 4); B.kind("unknown");
      B.tool("arrow"); [90, 45, 0, 315, 270, 225, 180, 135].forEach(function(a){ B.arrow(0.5, 0, a, 1.5); }); await done("dr_use"); }},
    {group:"draw: box on an incline", id:"2024-05", n:7, banner:["figdesc", "figdraw"], run:async function(){
      await pick("figdraw"); var B = board(); await B.show(); B.tool("surf"); B.drag(-6, -3, 5, 3); B.tool("block"); B.click(0, 0.2);
      var r = document.querySelector("#dr_svg rect").getBoundingClientRect(), svg = document.getElementById("dr_svg"), p = svg.createSVGPoint(); p.x = r.x + r.width / 2; p.y = r.y + r.height / 2;
      var c = p.matrixTransform(svg.getScreenCTM().inverse()), cx = (c.x - 320) / 40, cy = (200 - c.y) / 40, up = Math.atan2(6, 11) * 180 / Math.PI;
      B.tool("arrow"); [90, up, 0, 270, up + 180, 180, up + 90].forEach(function(a){ B.arrow(cx, cy, a, 1.8); }); await done("dr_use"); }},
    {group:"continuation from the saved list", id:"2024-05", n:2, banner:["previous"], run:async function(){
      /* question 1 worked first and kept; question 2 pasted with its heading finds it by number */
      reset(); await paste("Question 1.\n" + Q("2024-05", 1).text); await qSaveNow(); await qNew(); await wait(200);
      await paste("Question 2. [Continuation of previous question]\n" + Q("2024-05", 2).text);
      if(!document.querySelector("#qSim .qprev")) throw new Error("the saved question 1 was not used"); }},
    {group:"draw: particles with velocities", id:"2024-12", n:10, banner:["figdraw"], run:async function(){
      var B = board(); await B.show(); B.tool("point"); B.click(-1, 1); B.click(1, 1); B.click(-1, -1); B.click(1, -1); B.tool("arrow");
      B.arrow(-1, 1, 90, 1); B.arrow(1, 1, 0, 2); B.arrow(-1, -1, 225, 2); B.arrow(1, -1, 45, 2); await done("dr_use"); }}
  ];
  window.runWorkflow = async function(only){
    var rows = [], before = {}; Q_LIST.forEach(function(x){ before[x.id] = 1; });
    for(var i = 0; i < CASES.length; i++){ var C = CASES[i]; if(only && only.indexOf(i) < 0) continue;
      var q = Q(C.id, C.n), err = "";
      try { reset(); await wait(200); await paste(q.text); await wait(300);
        var b = banner(); if(C.run) await C.run(); runQuestion(); await wait(500);
        var got = answer(), key = (q.key || []).join("");
        /* the question is kept: load it back from the list and it must give the same answer */
        await qSaveNow(); var id = CUR_Q; CUR_Q = null; qClear(); await wait(300); await qLoad(id); await wait(900); runQuestion(); await wait(300);
        var again = answer();
        rows.push({group:C.group, question:C.id + " Q" + C.n, banner:b, bannerOK:C.banner.indexOf(b) > -1, answer:got || "-", key:key, answerOK:got === key, reloaded:again === got ? "same" : again || "-"});
      } catch(e){ rows.push({group:C.group, question:C.id + " Q" + C.n, banner:"?", bannerOK:false, answer:"error: " + e.message, key:(q.key || []).join(""), answerOK:false}); }
    }
    reset(); Q_LIST.filter(function(x){ return !before[x.id]; }).forEach(function(x){ qDel(x.id); }); console.table(rows);
    return rows;
  };
})();
