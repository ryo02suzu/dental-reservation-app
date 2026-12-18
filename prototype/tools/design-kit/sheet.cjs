// 画像を並べて1枚にする: node sheet.cjs <out.png> <cols> <cellWidth> <img...>
const { chromium } = require("playwright");
const fs = require("fs");
const [out, cols, cw, ...imgs] = process.argv.slice(2);
(async () => {
  const html = out.replace(/\.png$/, ".html");
  fs.writeFileSync(html, `<body style="margin:0;background:#777;display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:8px;padding:8px;align-items:start">${imgs.map(i => `<img src="file://${i}" width="${cw}">`).join("")}</body>`);
  const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
  const p = await b.newPage({ viewport: { width: cols * (+cw + 8) + 8, height: 600 } });
  await p.goto("file://" + html);
  await p.waitForTimeout(500);
  await p.screenshot({ path: out, fullPage: true });
  await b.close();
})();
