// node verify.cjs
const assert = require('assert'), K = require('./core.js'), M = K.LEVELS.main;
assert.equal(M.cells.length, 33); assert.equal(K.count(M.start), 32);
let b = M.start;
K.ROUTE.forEach((ms, i) => {
  if (i === 5) assert.equal(K.key(b), K.key(K.LEVELS.l4.start)); // 最後一塊開始前＝第 4 課
  const before = b;
  for (const [f, t] of ms) { b = K.play(M, b, f, t); assert(b, `第 ${i + 1} 塊有不合法的步`); }
  // 前五塊：剛好清掉該塊，其他洞的有無完全不變
  if (M.groups[i]) M.cells.forEach((_, c) => assert.equal(!!b[c], M.groups[i].includes(c) ? false : !!before[c]));
  console.log(`第 ${i + 1} 塊：${ms.length} 步，剩 ${K.count(b)} 顆`);
});
assert(K.won(M, b)); assert.equal(K.ROUTE.flat().length, 31);
for (const id of ['l1', 'l2', 'l3', 'l4']) {
  const L = K.LEVELS[id], s = K.solve(L, L.start);
  assert(s && K.won(L, K.replay(L, s))); assert.equal(s.length, K.count(L.start) - 1);
  console.log(`${id}：${s.length} 步可解`);
}
// 課文教的走法
const go = (id, ms) => { const L = K.LEVELS[id]; assert(K.won(L, K.replay(L, ms.map(([a, z]) => [L.I(a), L.I(z)])))); };
go('l1', [[[0, 0], [0, 2]], [[2, 1], [0, 1]], [[0, 2], [0, 0]]]);
go('l2', [[[0, 1], [0, 3]], [[2, 2], [0, 2]], [[0, 3], [0, 1]], [[0, 0], [0, 2]], [[2, 1], [0, 1]], [[0, 2], [0, 0]]]);
go('l3', [[[0, 0], [0, 2]], [[1, 0], [1, 2]], [[2, 0], [2, 2]], [[2, 3], [2, 1]], [[0, 2], [2, 2]], [[2, 1], [2, 3]]]);
assert.equal(K.play(M, M.start, M.I([0, 3]), M.I([0, 2])), null); // 不合法就不動
console.log('全部通過');
