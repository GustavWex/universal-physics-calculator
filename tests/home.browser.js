/* What Home shows for every past exam question with a key: a green answer must be right, an amber one ("check it") may be
   wrong. The node suites do not see the page's own wording, partial statement lists or two options shown together.
   Run it in the page: eval(await (await fetch("/tests/home.browser.js")).text()); await runHome()
   Own questions: await runHome([[id, text with options, "AC"], …]). May 2017 Q14 is green against a key that is probably wrong. */
window.runHome = async function(rows){
  if(!rows){ rows = []; JSON.parse(document.getElementById("examData").textContent).forEach(function(e){ e.questions.forEach(function(q){ if(q.key && q.key.length && !q.lang) rows.push([e.id + " Q" + q.n, q.text, [].concat(q.key).join("")]); }); }); }
  var c = {greenRight:0, greenWrong:0, amberRight:0, amberWrong:0, none:0, wrong:[]};
  for(var i = 0; i < rows.length; i++){
    CUR_Q = null; document.getElementById("qText").value = cleanPaste(rows[i][1]); runQuestion(); await new Promise(function(r){ setTimeout(r, 3); });
    var a = document.querySelector(".anshead"); if(!a){ c.none++; continue; }
    var got = Array.from(a.querySelectorAll("b")).map(function(b){ return (/^([A-Z])\)/.exec(b.textContent) || [])[1]; }).filter(Boolean).sort().join(""), key = rows[i][2].split("").sort().join(""), amber = a.classList.contains("unsure"), ok = got === key;
    c[(amber ? "amber" : "green") + (ok ? "Right" : "Wrong")]++; if(!ok && !amber) c.wrong.push(rows[i][0] + " got " + got + " key " + key);
  }
  qClearAll(true); return c;
};
