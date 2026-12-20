# Orders Dashboard — low-code editor concept

A front-end-only prototype of a low-code app editor. It explores one idea:
**writing JavaScript logic by describing it in plain English**, right inside the
editor's JS tab.

> Concept by Thamada Ashish · not affiliated with Appsmith

### ▶ Try it live: **https://roomslabdesigns-collab.github.io/appsmith-feature/**

Best on a desktop browser, 1280 px wide or more. Straight to the JS tab:
[`?tab=js`](https://roomslabdesigns-collab.github.io/appsmith-feature/?tab=js)

**No backend and no real AI.** Every piece of data, the `getOrders` query and all
"generated" code are hard-coded in [`src/data/`](src/data). Nothing is sent anywhere.

![The editor with Table1 bound to getOrders](docs/screenshots/01-editor-table.png)

---

## Contents

- [The idea](#the-idea)
- [Screenshots](#screenshots)
- [Features in detail](#features-in-detail)
- [The three examples](#the-three-examples)
- [Run it locally](#run-it-locally)
- [Open a specific state with a link](#open-a-specific-state-with-a-link)
- [Project structure](#project-structure)
- [Changing the demo data](#changing-the-demo-data)
- [What's not built](#whats-not-built)
- [Tech stack](#tech-stack)

---

## The idea

In low-code editors, the JS tab is where people get stuck. They can drag a table
onto a canvas and bind it to a query, but turning "only show big orders from last
week" into a `filter()` with date maths is a different skill.

This concept adds a box at the top of the JS tab: **"Describe what you want in
plain English"**. You describe the logic, and the editor:

1. shows a short **"Writing code…"** state in the code editor,
2. puts the **syntax-highlighted code** in the editor, with a suggestion bar
   giving a **one-line explanation** in plain words, and
3. lets you **Test run** it against the real table data (the result opens in
   the editor's **Response** panel), **Edit** it, or **Discard** it.

Everything else in the JS tab follows the editor's own layout: the function
picker and Run button, the line-number gutter, and the Response / Logs /
Linter / State panel.

The prototype fakes step 1–2 with three hard-coded examples, so the flow can be
shown and tested without any AI service.

---

## Screenshots

All screenshots are 1280 px wide, taken from the running prototype.

### 1. Editor — Table1 bound to a query
`Table1` shows 20 demo orders (order ID, customer, amount in ₹, date, status).
The orange name tag and the Properties panel both show the binding
`{{getOrders.data}}`, with "Evaluated value: Array (20 items)" and an
**Open query** shortcut.

![Editor with Table1 selected](docs/screenshots/01-editor-table.png)

### 2. Queries tab — `getOrders`
A fake PostgreSQL query with highlighting, a **"Used by Table1 → Table data"**
note with a **Show on canvas** link, and a fake response
(20 records · 84 ms) previewing the first rows.

![getOrders query](docs/screenshots/02-query-getOrders.png)

### 3. JS tab — the plain-English box above the JS editor
The prompt box with three example chips sits above the standard JS object
editor: `ƒx myFun1` picker, **Run**, the starter `JSObject1` code with fold
arrows and ▶ run markers, and the Response / Logs / Linter / State panel.

![JS tab prompt](docs/screenshots/03-js-prompt.png)

### 4. "Writing code…"
Shown in the code area for 1.5 seconds after a chip is chosen. The input, chips
and Run are locked while it runs.

![Writing code state](docs/screenshots/04-js-writing.png)

### 5. Result — orders above ₹10,000 from last week
![Big orders result](docs/screenshots/05-js-big-orders.png)

### 6. Result — count orders by status
![Count by status result](docs/screenshots/06-js-count-by-status.png)

### 7. Result — highlight late orders in red
![Late orders result](docs/screenshots/07-js-late-orders.png)

---

## Features in detail

### Editor shell
- Light theme, white background, thin grey borders, orange (`#E15615`) accent on
  primary buttons.
- **Top bar:** placeholder logo, `Pages / Page1`, the app name **Orders
  Dashboard**, search, Preview, **Share**, **Deploy**, and a **Reset demo** button.
- **Left:** an icon strip (Editor, Data, Packages, Settings) and a panel with
  **Queries / JS / UI** tabs.
- **Centre:** the canvas (or the query / JS editor when those tabs are open).
- **Right:** the **Properties** panel.
- **Bottom bar:** environment (Production), Connect Git, Debug, Help, and the
  credit line.

### UI tab and Table1
- Widget library with Suggested, Buttons, Display and Layout groups (display only).
- `Table1` on the canvas: 20 orders, ₹ amounts in Indian number format
  (e.g. ₹12,850), dates like *18 Dec 2026*, and coloured status pills
  (Delivered, Shipped, Processing, Pending, Cancelled). The table scrolls inside
  the widget.
- Click the table to select it; click empty canvas to deselect.
- **Properties when selected:** Content / Style tabs, the **Table data** binding,
  the evaluated value, **Bound to getOrders → Open query**, the column list,
  pagination and search/filter toggles.
- **Properties when nothing is selected:** canvas size picker
  (Fluid, Desktop, Tablet landscape, Tablet, Mobile).

### Queries tab
- `getOrders` in the list, opened by default when you enter the tab.
- Query header with datasource (`orders_db (PostgreSQL)`), "Run on page load: On"
  and a Run button.
- SQL with line numbers and highlighting.
- Binding note linking back to `Table1`, and a response preview.

### JS tab — JS object editor
- Left list: **Search** box, **+** (new JS object) and `JSObject1` with its
  yellow JS badge.
- Editor tab strip: `JSObject1 ×`, **+**, and a maximise icon.
- Toolbar: **ƒx function picker** (`myFun1`, `myFun2`), orange **Run**,
  settings and ⋮.
- Code area: the starter `JSObject1` code with a line-number gutter, fold
  arrows and ▶ markers on each function.
- Bottom panel: **Response / Logs / Linter / State**, collapsible with the
  chevron. Running `myFun1` on the starter code shows `undefined`; each run is
  added to Logs.

### JS tab — plain-English helper
- A box above the editor: text box + **Generate**, and three clickable example
  chips.
- Typing an example's exact text and pressing Enter also works (case and
  punctuation are ignored). Anything else shows a note that this concept only
  knows the three examples.
- **Writing code…** for 1.5 s in the code area, then:
  - the generated function appears in the editor, syntax-highlighted, and the
    function picker switches to it,
  - a suggestion bar shows the one-line explanation and three buttons:
  - **Test run** — opens the **Response** panel with the result (the toolbar
    **Run** does the same),
  - **Edit** — makes the code editable in place (**Done** to finish),
  - **Discard** — goes back to the starter code.
- The suggestion is kept when you switch tabs and come back.

### Reset demo
Puts the whole prototype back to its starting state: UI tab, Table1 selected,
query closed, JS suggestion cleared.

### Controls that aren't built
Buttons outside the concept (Share, Deploy, Preview, Run, Debug, Help, New, the
widget tiles and others) show a short note: *"Share isn't part of this concept
yet."* so a click never feels broken.

---

## The three examples

"Today" in the prototype is **19 Dec 2026**. All results match the 20 demo orders.

| Example | Generated function | How it's read | Result |
|---|---|---|---|
| Show only orders above ₹10,000 from last week | `bigOrdersLastWeek()` — `filter` on amount and date | "Last week" = the 7 days before today (12–18 Dec) | **4 orders**: ORD-1002, ORD-1004, ORD-1008, ORD-1013 |
| Count orders by status | `countByStatus()` — `reduce` into a count per status | — | Bar chart: Delivered 8, Shipped 4, Processing 3, Pending 3, Cancelled 2 |
| Highlight late orders in red | `isLate()` + `rowColor()` for the table's row background | "Late" = not delivered or cancelled, and placed more than 5 days ago | **5 rows** in red: ORD-1012, 1013, 1017, 1018, 1020 |

---

## Run it locally

Needs **Node 18+**.

```sh
git clone https://github.com/roomslabdesigns-collab/appsmith-feature.git
cd appsmith-feature
npm install
npm run dev
```

Open **http://localhost:5180**. Best viewed at **1280 px wide or more**; below
1100 px the editor scrolls sideways.

Other scripts:

```sh
npm run build     # type-check and build to dist/
npm run preview   # serve the built version
```

### Deployment
Every push to `main` builds the site and publishes it to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The production
build uses the base path `/appsmith-feature/` (set in `vite.config.ts`).

---

## Open a specific state with a link

Useful for demos and screenshots. Add these to the URL:

| Link | Opens |
|---|---|
| `/?tab=queries` | Queries tab with `getOrders` open |
| `/?tab=js` | JS tab, empty prompt |
| `/?tab=js&example=big-last-week` | Picks the ₹10,000 example |
| `/?tab=js&example=count-by-status` | Picks the count example |
| `/?tab=js&example=late-red` | Picks the late-orders example |
| add `&run=1` | Also clicks **Test run** |

Example: `http://localhost:5180/?tab=js&example=late-red&run=1`, or live:
[late orders, already run](https://roomslabdesigns-collab.github.io/appsmith-feature/?tab=js&example=late-red&run=1)

Reset demo ignores the link and always starts clean.

---

## Project structure

```
src/
├─ data/                 ← all hard-coded content
│  ├─ app.ts             app name, footer note, widget library list
│  ├─ orders.ts          20 demo orders, getOrders query, Table1 binding
│  └─ aiExamples.ts      the 3 examples: prompt, code, explanation, result
├─ components/
│  ├─ TopBar.tsx         logo, breadcrumb, Reset demo, Share, Deploy
│  ├─ IconRail.tsx       left icon strip
│  ├─ LeftPanel.tsx      UI / Queries / JS tabs and their lists
│  ├─ Canvas.tsx         canvas area
│  ├─ TableWidget.tsx    Table1
│  ├─ PropertiesPanel.tsx  canvas size, or Table1 properties
│  ├─ QueryEditor.tsx    getOrders view
│  ├─ JsEditor.tsx       JS object editor + plain-English helper + Response panel
│  ├─ JsCodeBlock.tsx    JS highlighting, gutter with fold and run markers
│  ├─ SqlBlock.tsx       SQL syntax highlighting
│  ├─ InertToast.tsx     "isn't part of this concept yet" note
│  └─ BottomBar.tsx      environment, Git, Debug, Help, credit line
├─ lib/                  formatting (₹, dates), status colours, link params
├─ App.tsx               layout and state
└─ index.css             Tailwind theme (colours, font)
docs/screenshots/        images used in this README
```

---

## Changing the demo data

- **Orders:** edit the `orders` array in [`src/data/orders.ts`](src/data/orders.ts).
- **The SQL text:** `getOrdersQuery.sql` in the same file.
- **Examples:** each entry in [`src/data/aiExamples.ts`](src/data/aiExamples.ts)
  has `prompt`, `code`, `explanation` and `result`. Results are hard-coded, so
  update them if you change the orders.
- **"Writing code…" duration:** `WRITING_DELAY_MS` (1500 ms) in the same file.
- **App name and credit line:** [`src/data/app.ts`](src/data/app.ts).

---

## What's not built

This is a concept, not a working editor:

- No drag and drop; the widget library is display only.
- **Test run** shows the stored result. Edited code is not executed (a note
  says so).
- The red highlight appears in the test-run preview only, not on Table1.
- Share, Deploy, Preview, the Pages menu, query Run, Debug, Help, new JS
  object, function settings and ⋮ show a "not part of this concept yet" note.
- No real datasource, query execution or AI.

---

## Tech stack

[Vite](https://vite.dev) · [React 18](https://react.dev) · TypeScript ·
[Tailwind CSS 4](https://tailwindcss.com) · [lucide-react](https://lucide.dev) icons

---

*Concept by Thamada Ashish · not affiliated with Appsmith. "Appsmith" is a
trademark of its owner; it is mentioned only to describe the inspiration for
this concept.*
