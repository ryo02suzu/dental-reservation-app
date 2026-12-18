# Arche design canvas — artboard kit

You are writing ONE artboard for a design canvas (Claude Design). An artboard is a single self-contained
`.dc.html` file. The gold standard is `project/Main.dc.html` (今日・iPhone) in this folder: read it completely
first and match its vocabulary exactly (colors, type, radii, rows, chips, buttons, glass navigation, icons).

The product: "Arche", a reservation system for Japanese dental clinics (clinic staff app, patient web booking,
reception kiosk, operator console). The owner wants it to look designed by a top human team at Apple's level,
current for late 2026, calm and precise — and NOT AI-generated. The working prototype (React) is the source of
truth for content and structure: `/home/user/dental-reservation-app/prototype` (read `DESIGN.md` for the domain
vocabulary, and the screen's source under `src/apps/...` for the real content). These artboards show the next,
refined design direction of those screens.

## 1. File format — follow exactly (each rule fails silently)

- Copy the skeleton of `project/Main.dc.html`: doctype, `<html lang="ja">`, `<head>` with charset, a short
  `<title>` naming the screen, and EXACTLY `<script src="./support.js"></script>`; then `<body><x-dc><helmet>…
  </helmet> ONE root element </x-dc>` and the closing `<script type="text/x-dc" data-dc-script data-props='…'>`
  block with `class Component extends DCLogic { renderVals() { return {}; } }`.
- `data-props` is single-quoted JSON and must contain `"$preview":{"width":W,"height":H}` = the frame size.
- All UI is literal markup inside `<x-dc>`. No `{{holes}}`, no loops, no script-built UI, no `<iframe>`,
  `<object>`, `<embed>`, no network (only the Google Fonts `<link>` already in the gold standard's helmet),
  no images. Write every row out by hand.
- Close every non-void element. Quote every attribute. Inline SVG children are closed explicitly
  (`<path d="…"></path>`), never self-closed.
- Styling goes in inline `style="…"` on each element (that is what the canvas editor lets people edit).
  `<helmet><style>` holds only the few basics from the gold standard (≤ 25 lines; you may add 2–4 tiny utility
  classes such as `.n` for tabular numbers). No CSS variables, no `!important`.
- Lay out sibling groups with flex or grid plus `gap` — never margins between siblings or whitespace.
- Copy is literal Japanese text in the markup.
- Controls are real elements: `<button>`, `<a href="#">`, `<input>` with a `<label>` (use `readonly` values to
  show filled states). Icon-only buttons get `aria-label`. Decorative SVG gets `aria-hidden="true"`.
- Touch targets ≥ 44px on phone and tablet: when the visible pill is shorter, wrap it like the gold standard
  (`<button style="height:44px; margin:-4px 0; display:flex; align-items:center"><span style="height:34px …">`).
- Text contrast ≥ 4.5:1 always (3:1 only for text ≥ 24px). Use ONLY the text colors in §3.
- No fake status bar, no fake keyboard, no device bezel. On phone leave the top 54px empty (safe area).
- No emoji. Icons are inline stroke SVG (see §4). No gradients as decoration (the bottom scroll-edge fade under
  the floating tab bar is the one functional exception), no left-border accent cards, no glow.
- Nothing may be clipped by accident: no text cut by a box or the frame, nothing overlapping.

### Frame kinds
- **Phone app screen**: root is FIXED `width: 390px; height: 844px; position: relative; overflow: hidden`.
  Content flows from the top; the floating glass tab bar sits at the bottom with the scroll-edge fade behind it
  (content may run under it — that is intended; choose content so that everything important sits above y≈690).
- **Phone sheet**: same 390×844 root; draw the dimmed screen behind (simplified, `rgba(0,0,0,0.3)` scrim) and the
  sheet with a 34px top radius, a grabber, a title row with 閉じる/完了, and its content.
- **Kiosk (tablet)**: FIXED `width: 1180px; height: 820px`. Huge type, targets ≥ 64px, one decision per screen.
- **Desktop / web app screen (a PAGE)**: FLUID root — no px width; `min-height: 100vh` on the root (the canvas
  frame is 1440×900 and `100vh` = the frame height); `display: flex; flex-wrap: wrap`; sidebar
  `flex: 1 1 248px; max-width: 100%`, content `flex: 999 1 560px; min-width: 0`, so the sidebar stacks above the
  content on a phone-width window; toolbars wrap (`flex-wrap: wrap`); wide tables/grids sit in an
  `overflow-x: auto` box; multi-column areas use
  `grid-template-columns: repeat(auto-fit, minmax(min(<min>px, 100%), 1fr))`. Never `height: 100%`.
  `$preview` is 1440×900.

## 2. Type

`font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Hiragino Sans', 'Noto Sans JP', sans-serif` on the root,
with `-webkit-font-smoothing: antialiased`. Sizes (px / line-height / weight):
34/41/700 screen title (phone) · 28/34/700 screen title (desktop) · 22/28/700 · 20/25/600 section title ·
17/22/600 row title, 17/22/400 body · 15/20 secondary · 14/600 button label · 13/18 meta · 12/16 chips and
small labels · 11/13 · 10/12 tab-bar labels. Numbers that line up get `class="n"` (tabular). Japanese body text
that wraps uses line-height ≥ 1.6. No letter-spacing on Japanese; `letter-spacing: -0.01em`–`-0.02em` only on
large numerals/Latin. Time is `9:30`, dates `12月18日（金）`, money `¥3,300`, separators `・`.

## 3. Color (light theme)

| role | value |
|---|---|
| ground | `#F2F2F7` |
| surface (cards, lists) | `#FFFFFF` |
| text primary (ink) | `#1D1D1F` |
| text secondary — the LIGHTEST text color allowed | `#636366` |
| icon / glyph gray (never text) | `#8E8E93` |
| hairline | `0.5px solid rgba(60,60,67,0.2)` |
| quiet fill (selected tab, gray buttons, tracks) | `rgba(120,120,128,0.14)` |
| sand (brand, solid; text on it is `#2B241B`) | `#C4B5A0` |
| sand tint (tinted buttons, 待ち chips) | `rgba(196,181,160,0.32)` |
| brown text (on white or sand tint) | `#6B5237` |
| accent solid (selected, in-progress; white text OK) | `#84694C` |
| completed (bars) | `#D9CFC0` |
| red text | `#C62F33` |
| red fill under white text | `#C9302F` |
| red tint | `rgba(217,58,63,0.1)` |

Red only for what needs attention now (未来院, allergy/medication alerts, cancellation, destructive). Brown/sand
is the single accent — a few places per screen. Everything else is ink and gray.
Avatar tones (initial in a 40px circle): slate `rgba(92,107,124,0.16)`/`#46535F` · sage `rgba(110,139,118,0.2)`/`#45604D`
· clay `rgba(180,112,94,0.16)`/`#8C4A3A` · ocean `rgba(79,124,138,0.16)`/`#36606C` · plum `rgba(123,106,140,0.16)`/`#5B4B6B`
· sand `rgba(196,181,160,0.4)`/`#6B5237` · graphite `rgba(120,120,128,0.16)`/`#48484A`.
Staff colors: 佐伯 (院長) graphite · 高木 (歯科医師) plum · 森 (歯科衛生士) sage · 川口 (歯科衛生士) ocean · 小野 (歯科助手) sand · 石井 (受付) clay.

## 4. Shapes and components (copy the markup patterns from the gold standard)

- Radii: cards and grouped lists 24 · inner tiles 16 · chips 8 · buttons are capsules · sheets 34 (top corners) ·
  desktop dialogs/inspector 26 · avatars are circles. No shadows on content; only the floating glass has one.
- **Glass is for the navigation layer only** (tab bar, floating search/action circles, desktop sidebar and
  toolbar capsules): `background: rgba(255,255,255,0.72); backdrop-filter: blur(24px) saturate(180%)` (+ the
  `-webkit-` twin) `; box-shadow: 0 8px 28px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(255,255,255,0.7)`.
  Never on content cards.
- **Phone tab bar**: copy the `<nav>` from the gold standard verbatim; move `aria-current="page"`, the quiet fill
  and the brown color/600 weight to the active tab (今日 / 台帳 / 患者 / お知らせ / その他). Keep the search circle.
- **Section**: title 20/25/600 with a small gray count, 10px gap, then a white card (radius 24, `padding: 0 16px`).
- **Row**: the 3-column grid from the gold standard (40px avatar · text · action); name 17/600 + one chip;
  ONE meta line (13/18 gray, ≤ 20 full-width characters) — a second meta line only when it carries something
  the person must see before acting. One action per row at most.
- **Buttons**: filled ink (`#1D1D1F`, white label) for THE one primary action on a screen; tinted
  (sand tint + brown label) for row actions; gray (`rgba(120,120,128,0.14)`, ink label); destructive tinted
  (red tint + red text). Heights: 34 in rows, 44 standalone, 50 for the main call-to-action (radius 14 or capsule).
- **Status pills** (12/16/600, radius 8, `padding: 2px 7px`): 予約 = gray text with a 0.5px gray outline ·
  来院済 = sand tint + brown · 診療中 = `#84694C` + white · 完了 = quiet fill + `#636366` · 未来院 = red tint + red ·
  Web仮予約 = 0.5px dashed `#84694C` outline + brown · キャンセル = red tint + red. Do not repeat a pill that says
  nothing (a normal confirmed booking needs no pill).
- **Icons**: 24×24 viewBox, `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
  stroke-linejoin="round"`, simple geometric shapes in the same hand as the tab-bar icons in the gold standard.
  Draw the few you need; keep each to 1–3 simple paths. Useful ones:
  plus `M12 5v14M5 12h14` · chevron-right `M9 5.5l6.5 6.5L9 18.5` · chevron-left `M15 5.5L8.5 12l6.5 6.5` ·
  check `M5 12.5l4.5 4.5L19 7.5` · close `M6 6l12 12M18 6L6 18` · clock `<circle cx="12" cy="12" r="8.5"/>` + `M12 7.5V12l3 2` ·
  search `<circle cx="11" cy="11" r="6.5"/>` + `M16 16l4.5 4.5` · phone `M6 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5.5a2 2 0 0 1 2-2z` ·
  alert `M12 4l9 15.5H3L12 4z` + `M12 10v4.5M12 17.2v.3` · tooth `M12 5.5C10.6 4.4 9.4 3.5 7.8 3.5 5.5 3.5 4 5.3 4 7.8c0 2 .8 3.2 1.2 5.2.5 2.5.7 7.5 2.4 7.5 1.6 0 1.3-5 4.4-5s2.800 5 4.4 5c1.700 0 1.900-5 2.4-7.5.4-2 1.2-3.2 1.200-5.200 0-2.500-1.500-4.300-3.800-4.300-1.600 0-2.800.9-4.200 2z`.
- **Day map / time grids**: absolutely positioned bars as in the gold standard (completed `#D9CFC0`, in progress
  `#84694C`, waiting `#C4B5A0`, late `#D93A3F`, upcoming `rgba(60,60,67,0.2)`, lunch hatch, red now-line).

## 5. Content

Use the prototype's real sample data — never invent filler, never lorem ipsum. The demo "today" is
12月18日（金）, the clock reads 10:42, the clinic is ひだまり歯科クリニック (東京都世田谷区桜新町 2-14-8 ひだまりビル 2F,
03-1234-5678, 東急田園都市線「桜新町」駅 南口から徒歩3分; 午前 9:00–13:00 / 午後 14:30–19:00, 土曜の午後は 14:00–17:00,
木・日・祝は休診), units ユニット1–4 (U1 佐伯 直人・院長, U2 高木 美穂・歯科医師, U3 森 彩花・歯科衛生士, U4 川口 優奈・歯科衛生士),
reception 石井 真央, assistant 小野 千尋. Run `node prototype/tools/today.mjs` (from /home/user/dental-reservation-app)
for today's appointments and the highlighted patients (late: 小林 陸 p009 · anticoagulant: 佐野 恵子 p015 ·
latex allergy: 市川 優子 p022 · first visit: 金子 昭夫 p031 · the patient-app user: 田中 美咲 p004, next booking
12月25日（金）15:30 定期検診). Staff-facing copy is terse (「受付する」「診療を開始」「確定する」); patient-facing
copy is polite (「ご予約」「お名前」). Dental terms must be right (DESIGN.md §3). Insurance check in 2026 = マイナ保険証
をカードリーダーで確認（持っていない人は資格確認書）.

## 6. Check your work — mandatory

Render and look (from /home/user/dental-reservation-app):
`node /tmp/claude-0/s/947001022934/scratchpad/preview.cjs <abs path to your .dc.html> <out.png> <W> <H> 2`
(for a desktop PAGE also render at 390×1600 to confirm it stacks without overflow; the tool prints the
document's scrollWidth/scrollHeight — scrollWidth must equal W). Open the PNG with the Read tool. The preview
machine's Japanese font is a fallback: glyph shapes differ, widths are similar. Look for: wrapped or truncated
text, uneven spacing, misalignment, anything overlapping or clipped, weak hierarchy, too many chips/pills,
too much gray meta text. Fix and re-render until a senior Apple designer would sign it. At least two rounds.
Keep the file lean (aim for 12–22k characters).
