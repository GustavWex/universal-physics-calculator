/* Short one- and two-step questions in everyday wording: node tests/everyday.js [-v]
   (counts with "each", halves, headings, irrelevant numbers, devices and processes mentioned in passing) */
const path = require("path"), app = require("./load").load(process.env.APP_FILE), rows = require("./everyday.json"), v = process.argv.includes("-v");
let right = 0, wrong = 0, none = 0;
rows.forEach(x => {
  const r = app.answerOf(x.text), got = r.pick ? r.pick.join("") : "";
  if(!got) none++; else if(got === x.key) right++; else { wrong++; if(v) console.log(x.id, "key", x.key, "got", got, "|", x.text.split("\n")[0].slice(0, 160)); }
});
console.log(`Everyday questions: ${right} right, ${wrong} wrong, ${none} not answered (of ${rows.length}).`);
