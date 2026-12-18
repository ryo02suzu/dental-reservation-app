// アートボード（.dc.html）をそのまま描いて撮る: node preview.cjs <file> <out.png> <w> <h> [scale]
const { chromium } = require("playwright");
const [file, out, w, h, scale] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +(scale || 2), locale: "ja-JP" });
  const p = await ctx.newPage();
  await p.route(/support\.js/, r => r.fulfill({ status: 200, contentType: "text/javascript", body: "" }));
  await p.goto("file://" + file);
  await p.waitForTimeout(700);
  const over = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight }));
  await p.screenshot({ path: out });
  console.log(out, JSON.stringify(over));
  await b.close();
})();
