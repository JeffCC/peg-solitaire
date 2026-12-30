// 孔明棋規則、練習題與大棋盤的模組路線（瀏覽器與 node 共用）
(function (root) {
  const DIR = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  const cross = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if ((r > 1 && r < 5) || (c > 1 && c < 5)) cross.push([r, c]);
  const rect = (h, w) => Array.from({ length: h * w }, (_, i) => [Math.floor(i / w), i % w]);
  const at = s => ['ABCDEFG'.indexOf(s[0]) , +s[1] - 1].reverse(); // 'D4' → [3, 3]
  const list = s => s.split(' ').map(at);

  // cells 洞、pegs 開局棋子、home 最後一顆要停的洞、groups 著色分組
  function level(d) {
    const idx = {}; d.cells.forEach(([r, c], i) => idx[r + ',' + c] = i);
    const I = ([r, c]) => idx[r + ',' + c];
    const jumps = d.cells.map(([r, c], f) => DIR.map(([a, b]) => ({ f, m: I([r + a, c + b]), t: I([r + 2 * a, c + 2 * b]) })).filter(j => j.t !== undefined && j.m !== undefined));
    const start = d.cells.map(() => 0); d.pegs.forEach((p, i) => start[I(p)] = i + 1); // 值是棋子編號，0 是空洞
    return { ...d, I, jumps, start, home: I(d.home), groups: (d.groups || []).map(g => g.map(I)),
      name: i => 'ABCDEFG'[d.cells[i][1]] + (d.cells[i][0] + 1) };
  }

  const LEVELS = {
    main: level({ cells: cross, pegs: cross.filter(([r, c]) => r !== 3 || c !== 3), home: [3, 3],
      groups: ['C4 C5 C6', 'C3 D3 E3', 'C1 D1 E1 C2 D2 E2', 'A3 B3 A4 B4 A5 B5', 'F3 G3 F4 G4 F5 G5'].map(list) }),
    l1: level({ cells: [[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], pegs: [[0, 0], [0, 1], [1, 1], [2, 1]], home: [0, 0], groups: [[[0, 1], [1, 1], [2, 1]]] }),
    l2: level({ cells: rect(3, 4), pegs: [[0, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], home: [0, 0], groups: [[[0, 2], [1, 2], [2, 2]], [[0, 1], [1, 1], [2, 1]]] }),
    l3: level({ cells: rect(3, 4), pegs: [[2, 3], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], home: [2, 3], groups: [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]] })
  };

  // 大棋盤示範路線：六塊依序清空，共 31 步；前五塊清完後，其他洞完全不變
  const M = LEVELS.main;
  const ROUTE = ['B4>D4 C6>C4 D4>B4', 'C2>C4 E3>C3 C4>C2', 'C1>C3 D1>D3 E1>E3 E4>E2 C3>E3 E2>E4', 'A3>C3 A4>C4 A5>C5 D5>B5 C3>C5 B5>D5',
    'G3>E3 E4>E2 G4>E4 E5>E3 E2>E4 G5>E5', 'D5>F5 E7>E5 E4>E6 C7>E7 E7>E5 F5>D5 D6>D4']
    .map(s => s.split(' ').map(m => m.split('>').map(p => M.I(at(p)))));

  const jump = (L, b, f, t) => L.jumps[f].find(j => j.t === t && b[f] && b[j.m] && !b[t]);
  const legal = (L, b, f) => L.jumps[f].filter(j => b[f] && b[j.m] && !b[j.t]);
  function play(L, b, f, t) {
    const j = jump(L, b, f, t); if (!j) return null;
    const n = [...b]; n[t] = n[f]; n[f] = n[j.m] = 0; return n;
  }
  function replay(L, moves) { let b = L.start; for (const [f, t] of moves) { b = b && play(L, b, f, t); } return b; }
  // 第 4 課是路線的最後一塊，第 5 課是完整的大棋盤
  const rest = replay(M, ROUTE.slice(0, 5).flat());
  LEVELS.l4 = { ...M, pegs: M.cells.filter((_, i) => rest[i]) };
  LEVELS.l4.start = M.cells.map((c, i) => rest[i] ? LEVELS.l4.pegs.indexOf(c) + 1 : 0);
  LEVELS.l5 = M;
  const count = b => b.filter(Boolean).length;
  const stuck = (L, b) => !b.some((_, f) => legal(L, b, f).length);
  const won = (L, b) => count(b) === 1 && !!b[L.home];
  const key = b => b.map(x => x ? 1 : 0).join('');
  // 小盤面用：找出走到 home 的步驟，無解回傳 null
  function solve(L, b, seen = new Set()) {
    if (count(b) === 1) return b[L.home] ? [] : null;
    const k = key(b); if (seen.has(k)) return null; seen.add(k);
    for (let f = 0; f < b.length; f++) for (const j of legal(L, b, f)) {
      const r = solve(L, play(L, b, f, j.t), seen); if (r) return [[f, j.t], ...r];
    }
    return null;
  }
  const api = { LEVELS, ROUTE, jump, legal, play, replay, count, stuck, won, key, solve };
  if (typeof module !== 'undefined') module.exports = api; else root.PegSolitaire = api;
})(globalThis);
