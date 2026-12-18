/* Loads the calculator's script into Node with a do-nothing DOM, so the
   search, extraction and option scoring can be tested without a browser. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");

function fake(name){
  const store = {};
  const fn = function(){ return fake(name + "()"); };
  return new Proxy(fn, {
    get(t, k){
      if(k in store) return store[k];
      if(k === Symbol.toPrimitive) return () => "";
      if(k === Symbol.iterator) return function*(){};
      if(k === "length") return 0;
      if(k === "value" || k === "innerHTML" || k === "textContent") return "";
      if(k === "dataset" || k === "style") return (store[k] = {});
      if(k === "then") return undefined;
      if(k === "querySelectorAll" || k === "getElementsByTagName") return () => [];
      if(k === "querySelector" || k === "closest") return () => null;
      return (store[k] = fake(name + "." + String(k)));
    },
    set(t, k, v){ store[k] = v; return true; },
    apply(){ return fake(name + "()"); },
    construct(){ return fake("new " + name); }
  });
}

function load(file){
  file = file || process.env.APP_FILE || path.join(__dirname, "..", "universal-physics-calculator.html");
  const html = fs.readFileSync(file, "utf8");
  const m = /<script>([\s\S]*?)<\/script>/.exec(html);
  if(!m) throw new Error("no <script> in " + file);
  const els = {};
  const document = {
    getElementById: id => els[id] || (els[id] = fake("#" + id)),
    querySelectorAll: () => [], querySelector: () => null,
    addEventListener(){}, createElement: () => fake("el"), activeElement: null, body: fake("body")
  };
  const ctx = { document, window: { scrollTo(){}, addEventListener(){} }, console, Event: function(){}, setTimeout, clearTimeout, Math, navigator: {},
    DecompressionStream: globalThis.DecompressionStream, Uint8Array, TextDecoder };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  /* expose the script's top-level declarations on the context */
  vm.runInContext(m[1], ctx, { filename: "calculator.js" });
  return ctx;
}
module.exports = { load };
