// Copied here by game/deploy.mjs in the combat-latin project. Change it there.
// Turns the list of events into the private page: who is playing, for how long, and on which battles.
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DAY = 86400000;
export function numbers(events, arms, names, now = Date.now()) {
  const players = new Map(), battles = new Map(), errors = new Map();
  const B = (b) => { b = String(b); if (!battles.has(b)) battles.set(b, { b, who: new Set(), starts: 0, wins: 0, losses: 0, seconds: 0 }); return battles.get(b); };
  for (const e of [...events].sort((a, b) => a.at - b.at)) {
    const d = e.data;
    if (!players.has(e.id)) players.set(e.id, { id: e.id, first: e.at, last: e.at, days: new Set(), seconds: 0, won: 0, country: '', device: '', from: '' });
    const p = players.get(e.id);
    p.last = e.at;
    p.days.add(Math.floor(e.at / DAY));
    if (e.name === 'open') { p.country = d.country || p.country; p.device = d.device || p.device; p.from ||= d.from || ''; }
    if (e.name === 'time') { const s = Math.min(120, Math.max(0, +d.seconds || 0)); p.seconds += s; const b = B(d.battle); b.seconds += s; b.who.add(e.id); }
    if (e.name === 'battle_start') { const b = B(d.battle); b.starts++; b.who.add(e.id); p.on = String(d.battle); }
    if (e.name === 'battle_won') { B(d.battle).wins++; p.won = Math.max(p.won, +d.battle || 0); }
    if (e.name === 'battle_lost') B(d.battle).losses++;
    if (e.name === 'night_over') B(d.shared ? 'night' : 'endless').losses++;
    if (e.name === 'error') errors.set(d.text, (errors.get(d.text) || 0) + 1);
  }
  const all = [...players.values()], order = (b) => (+b || (b === 'endless' ? 98 : 99));
  const label = (b) => (names[+b - 1] ? `${b}. ${names[+b - 1]}` : b === 'night' ? "Tonight's battle" : b === 'endless' ? 'Endless night' : b);
  const seen = {};
  for (const x of arms) {
    const t = ((seen[x.key] ||= {})[x.arm] ||= { people: 0, won: 0 });
    t.people++;
    if (players.get(x.id)?.won >= 1) t.won++;
  }
  return {
    people: all.length, today: all.filter((p) => now - p.last < DAY).length, week: all.filter((p) => now - p.last < 7 * DAY).length, back: all.filter((p) => p.days.size > 1).length,
    seconds: all.reduce((s, p) => s + p.seconds, 0),
    players: all.sort((a, b) => b.last - a.last).map((p) => ({ ...p, days: p.days.size, on: p.on ? label(p.on) : 'Has not started a battle' })),
    battles: [...battles.values()].sort((a, b) => order(a.b) - order(b.b)).map((b) => ({ ...b, who: b.who.size, name: label(b.b) })),
    tests: seen, errors: [...errors].sort((a, b) => b[1] - a[1]).slice(0, 5),
  };
}
const time = (s) => (s < 60 ? `${Math.round(s)} s` : s < 3600 ? `${Math.floor(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`);
const when = (t) => new Date(t).toISOString().slice(0, 16).replace('T', ' ');
const land = (c) => { try { return c ? new Intl.DisplayNames('en', { type: 'region' }).of(c) : 'Not known'; } catch { return c; } };
const table = (head, rows) => `<div class="scroll"><table><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
export function page(n, note = '') {
  const body = !n ? `<h1>Tessera numbers</h1>${note ? `<p role="alert"><b>${esc(note)}</b></p>` : ''}<form method="post" action=""><label for="k">Key</label><input id="k" name="key" type="password" autocomplete="current-password" required><button>Show the numbers</button></form>`
    : `<h1>Tessera numbers</h1><p>Players are numbered at random, because the game never asks for names. Brave, and anyone who sends a privacy signal, is not counted. Times are in UTC.</p>
<dl><div><dt>Players</dt><dd>${n.people}</dd></div><div><dt>In the last day</dt><dd>${n.today}</dd></div><div><dt>In the last 7 days</dt><dd>${n.week}</dd></div><div><dt>Came back another day</dt><dd>${n.back}</dd></div><div><dt>Time spent playing</dt><dd>${time(n.seconds)}</dd></div></dl>
<h2>Battles</h2>${n.battles.length ? table(['Battle', 'Players', 'Started', 'Won', 'Lost', 'Left early', 'Time played', 'Time for each player'], n.battles.map((b) => [b.name, b.who, b.starts, b.wins, b.losses, Math.max(0, b.starts - b.wins - b.losses), time(b.seconds), time(b.seconds / (b.who || 1))])) : '<p>Nobody has started a battle yet.</p>'}
<h2>Players</h2>${n.players.length ? table(['Player', 'Country', 'Device', 'Came from', 'First seen', 'Last seen', 'Days', 'Time played', 'Battles won up to', 'Last battle'], n.players.slice(0, 100).map((p) => [p.id.slice(0, 6), land(p.country), p.device || 'Not known', p.from || 'Typed or not known', when(p.first), when(p.last), p.days, time(p.seconds), p.won || 'None', p.on])) : '<p>Nobody has played yet.</p>'}${n.players.length > 100 ? `<p>These are the latest 100 of ${n.players.length} players.</p>` : ''}
<h2>First screen test</h2>${table(['Opens on', 'People', 'Won the first battle'], Object.entries(n.tests.first_screen || {}).map(([a, t]) => [a === 'title' ? 'The title' : 'The first battle', t.people, `${t.won} (${Math.round((t.won / t.people) * 100)}%)`]))}
${n.errors.length ? `<h2>Errors</h2>${table(['Times', 'Message'], n.errors.map(([t, c]) => [c, t]))}` : ''}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Tessera numbers</title><style>@font-face{font-family:Figtree;src:url(figtree.ttf);font-weight:300 900}body{margin:0;padding:32px;background:#0b1330;color:#fdf9ee;font:16px/1.5 Figtree,system-ui,sans-serif}main{max-width:1200px;margin:auto}h1{font-size:36px;margin:0 0 8px}h2{font-size:24px;margin:40px 0 12px}dl{display:flex;flex-wrap:wrap;gap:16px 40px;margin:24px 0}dd{margin:0;font-size:32px;font-weight:800;color:#f0b428}.scroll{overflow-x:auto}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:10px 16px 10px 0;border-bottom:1px solid #2b3b78;white-space:nowrap}form{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:24px}input,button{font:inherit;min-height:44px;padding:0 14px;border-radius:6px;border:1px solid #6f82c8}button{background:#f0b428;color:#1c1202;font-weight:800;border:0;cursor:pointer}</style></head><body><main>${body}</main></body></html>`;
}
