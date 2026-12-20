/* Runs a long test script on several processes at once and merges the results (the M1 has 4 fast cores; each process
   loads its own copy of the app, about 150 MB). A script uses it like this:
     const P = require("../tools/par")(__filename);
     items.forEach((it, i) => { if(!P.take(i)) return; ...answer it, push a row with i... });
     if(P.worker) return P.send(rows);                 // a worker hands its rows to the main process
     P.gather(rows).then(all => print(all));           // the main process gets every worker's rows, in item order
   The number of processes: -j N on the command line, else the JOBS environment variable, else 4 (at most the number of
   cores). -j 1 runs everything in one process, as before. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), { spawn } = require("child_process");

module.exports = function par(file){
  const argv = process.argv.slice(2), ji = argv.indexOf("-j");
  const jobs = Math.max(1, Math.min(os.cpus().length, ji > -1 ? +argv[ji + 1] || 1 : +process.env.JOBS || 4));
  const shard = process.env.PAR_SHARD;
  if(shard){
    const [k, n] = shard.split("/").map(Number);
    return { worker: true, jobs: n, take: i => i % n === k,
      send(data){ fs.writeFileSync(process.env.PAR_OUT, JSON.stringify(data)); } };
  }
  if(jobs <= 1) return { worker: false, jobs: 1, take: () => true, gather: rows => Promise.resolve(rows) };
  const args = argv.filter((a, i) => !(a === "-j" || (i > 0 && argv[i - 1] === "-j")));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "par-"));
  return { worker: false, jobs, take: () => false,
    gather(){
      return Promise.all(Array.from({ length: jobs }, (_, k) => new Promise((res, rej) => {
        const out = path.join(dir, k + ".json");
        const ch = spawn(process.execPath, [file].concat(args), { stdio: ["ignore", "ignore", "inherit"],
          env: Object.assign({}, process.env, { PAR_SHARD: k + "/" + jobs, PAR_OUT: out }) });
        ch.on("exit", code => {
          if(code !== 0 || !fs.existsSync(out)) return rej(new Error("worker " + k + " stopped with code " + code));
          const d = JSON.parse(fs.readFileSync(out, "utf8")); fs.unlinkSync(out); res(d);
        });
      }))).then(parts => { fs.rmSync(dir, { recursive: true, force: true });
        /* arrays of rows with an index i are merged in item order; anything else comes back as the list of parts */
        return parts.every(Array.isArray) ? [].concat(...parts).sort((a, b) => (a.i || 0) - (b.i || 0)) : parts; });
    } };
};
