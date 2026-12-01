// Dark-mode hover fix: DC hover styles live in .scpN:hover rules; re-map light hover backgrounds under [data-ws-theme="dark"].
(() => {
const MAP = [
  [/^rgb\((2[2-5]\d), (2[2-5]\d), (2[2-5]\d)\)$/, 'rgba(255, 255, 255, 0.06)'],
  [/^rgba\(0, 99, 233, 0\.(0\d|1\d?)\)$/, 'rgba(90, 168, 255, 0.14)'],
  [/^rgb\(253, 236, 239\)$/, 'rgba(225, 70, 100, 0.16)']
];
const COLOR = { 'rgb(0, 99, 233)':'#8CC0FF', 'rgb(22, 31, 64)':'#FFFFFF', 'rgb(7, 68, 140)':'#B8D6FF', 'rgb(225, 70, 100)':'#FF8FA3' };
let sheet, done = new Set();
const run = () => {
  if (!sheet) { const el = document.createElement('style'); el.id = 'ws-dark-hover'; document.head.appendChild(el); sheet = el.sheet; }
  for (const ss of document.styleSheets) { let rules; try { rules = ss.cssRules; } catch (e) { continue; } if (ss === sheet) continue;
    for (const r of rules) { const sel = r.selectorText; if (!sel || !/^\.scp[\w-]+:hover$/.test(sel) || done.has(sel)) continue; done.add(sel);
      const bg = r.style.getPropertyValue('background') || r.style.getPropertyValue('background-color'), c = r.style.getPropertyValue('color'); let out = '';
      for (const [re, v] of MAP) if (re.test(bg)) { out += 'background:' + v + ' !important;'; break; }
      if (COLOR[c]) out += 'color:' + COLOR[c] + ' !important;';
      const bc = r.style.getPropertyValue('border-color'); if (/^rgb\((19|2[0-5])\d, (19|2[0-5])\d, (19|2[0-5])\d\)$/.test(bc)) out += 'border-color:rgba(127, 235, 255, 0.22) !important;';
      if (out) sheet.insertRule('[data-ws-theme="dark"] ' + sel + '{' + out + '}', sheet.cssRules.length); } }
};
const AI_GLYPHS = new Set(['bolt','auto_awesome']);
const tag = root => (root.querySelectorAll ? root.querySelectorAll('.ms') : []).forEach(el => { const on = AI_GLYPHS.has(el.textContent.trim()); if (on && !el.hasAttribute('data-ai')) el.setAttribute('data-ai', '1'); else if (!on && el.getAttribute('data-ai') === 'auto') el.removeAttribute('data-ai'); });
const start = () => { run(); tag(document); new MutationObserver(ms => ms.forEach(mu => { const t = mu.target.nodeType === 3 ? mu.target.parentElement : mu.target; if (t) tag(t.parentElement || t); })).observe(document.body, { childList:true, subtree:true, characterData:true }); new MutationObserver(() => run()).observe(document.head, { childList:true, subtree:true, characterData:true }); setInterval(run, 1500); };
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
