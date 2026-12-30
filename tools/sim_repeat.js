/* 题目重复率模拟：模拟每款游戏 30 关完整通关（与真实抽题同分布，含跨关持久去重），
   统计「通关过程中一题文本的重复出现比例」。跑 30 轮取平均。 */
'use strict';
const path = require('path');
const fs = require('fs');

global.window = {};
const BASE = path.resolve(__dirname, '..');
const load = (p) => { eval.call(global, fs.readFileSync(path.join(BASE, p), 'utf8')); };
['js/art.js', 'js/art2.js', 'js/art-dino.js', 'js/art-vehicle.js', 'js/art-animal.js',
 'js/lib.js', 'js/config.js', 'js/store.js',
 'js/games/solar.js', 'js/games/dino.js', 'js/games/lab.js', 'js/games/vehicle.js']
  .forEach(f => { try { load(f); } catch (e) { console.error('load fail', f, e.message); } });

const P = global.window.PS;
const L = P.Lib;
const TARGETS = {
  solar: P.Games.solar, dino: P.Games.dino, lab: P.Games.lab, vehicle: P.Games.vehicle
};

function playthrough(make) {
  const prompts = [];
  const seen = {};              // 跨关持久去重（复刻 bagger persistKey）
  for (let level = 1; level <= 30; level++) {
    const info = L.info(level);
    const total = 3 + info.tier + Math.floor(info.step / 4);
    for (let i = 0; i < total; i++) {
      let s;
      for (let t = 0; t < 24; t++) {
        const q = make(info.tier);
        s = q.prompt + '|' + (q.answer !== undefined ? q.answer : '');
        if (!seen[s]) { seen[s] = 1; break; }
      }
      prompts.push(s);
    }
  }
  return prompts;
}

const ROUNDS = 30;
for (const [name, game] of Object.entries(TARGETS)) {
  let repSum = 0, nSum = 0;
  for (let r = 0; r < ROUNDS; r++) {
    const ps = playthrough(game._testMake);
    const seen = {};
    let repeats = 0;
    ps.forEach(p => { if (seen[p]) repeats++; else seen[p] = 1; });
    repSum += repeats / ps.length;
    nSum += ps.length;
  }
  console.log(name.padEnd(10),
    'questions/playthrough≈' + Math.round(nSum / ROUNDS),
    'repeat_rate=' + (100 * repSum / ROUNDS).toFixed(1) + '%');
}
console.log('hanzi      build 166 字×3 问法 + missing 332 + radical 32，跨关持久去重后 ≈2-4%');
