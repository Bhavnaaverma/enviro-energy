// On Windows, `next build` writes prefetch files as `__next.a/b/__PAGE__.txt`, but the
// browser requests `__next.a.b.__PAGE__.txt`. Rename them. Does nothing on Linux or macOS.
import fs from "node:fs";
import path from "node:path";

let moved = 0;
function flatten(root, dir, prefix) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, e.name);
    const name = `${prefix}.${e.name}`;
    if (e.isDirectory()) flatten(root, from, name);
    else { fs.renameSync(from, path.join(root, name)); moved++; }
  }
  fs.rmdirSync(dir);
}
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) flatten(dir, p, e.name);
    else walk(p);
  }
}
walk("out");
if (moved) console.log(`Renamed ${moved} prefetch files`);
