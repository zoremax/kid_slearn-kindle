/* 按 tier 拆解重复来源，找重灾区 */
'use strict';
const path = require('path');
const fs = require('fs');
global.window = {};
const BASE = path.resolve(__dirname, '..');
const load = (p) => { eval.call(global, fs.readFileSync(path.join(BASE, p), 'utf8')); };
['js/art.js', 'js/art2.js', 'js/art-dino.js', 'js/art-vehicle.js', 'js/art-animal.js',
 'js/lib.js', 'js/config.js', 'js/store.js',
 'js/games/solar.js', 'js/games/dino.js', 'js/games/lab.js', 'js/games/vehicle.js']
  .forEach(f => load(f));
const P = global.window.PS;
const L = P.Lib;

function perTier(name, game) {
  console.log('== ' + name + ' ==');
  for (let tier = 0; tier < 3; tier++) {
    const modeCount = {}, seen = {};
    let n = 0, rep = 0;
    for (let level = 0; level < 10; level++) {
      const total = 3 + tier + Math.floor(level / 4);
      for (let i = 0; i < total; i++) {
        for (let t = 0; t < 40; t++) {
          const q = game._testMake(tier);
          const s = q.prompt + '|' + (q.answer !== undefined ? q.answer : '');
          if (seen[s]) continue;
          seen[s] = 1;
          modeCount[q.mode] = (modeCount[q.mode] || 0) + 1;
          n++; break;
        }
        n++; // no-op keep n aligned with draws
      }
    }
    // 统计该 tier 的唯一题数（抽 400 次去重）
    const uniq = {};
    for (let i = 0; i < 400; i++) {
      const q = game._testMake(tier);
      uniq[q.prompt + '|' + (q.answer !== undefined ? q.answer : '')] = 1;
    }
    console.log('tier' + tier, 'draws≈' + (10 * (3 + tier + 2)), 'unique_pool≈' + Object.keys(uniq).length, Object.keys(modeCount).join(','));
  }
}
Object.entries({ solar: P.Games.solar, dino: P.Games.dino, lab: P.Games.lab, vehicle: P.Games.vehicle }).forEach(([k, v]) => perTier(k, v));
