// 胜率以平局计半胜。对照组来自同一赛季，最多相差一场等价胜场。
export function games(r) { return r.w + r.l + r.t; }
export function rate(r) { return (r.w + r.t / 2) / games(r); }
export function analyze(rows, team, threshold) {
  const seasons = rows.filter(r => r.team === team && rate(r) >= threshold).map(r => {
    const peers = rows.filter(p => p.team !== team && p.year === r.year && Math.abs(rate(p) - rate(r)) * games(r) <= 1 + 1e-9);
    const advanced = peers.filter(p => p.stage >= 3).length;
    return {...r, peers: peers.length, advanced, baseline: peers.length ? advanced / peers.length : null};
  });
  const matched = seasons.filter(r => r.baseline !== null);
  const expected = matched.reduce((a,r) => a + r.baseline, 0);
  const actual = matched.filter(r => r.stage >= 3).length;
  return {seasons, matched: matched.length, expected, actual, shortfall: expected - actual};
}
