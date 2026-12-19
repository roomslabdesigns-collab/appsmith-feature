# Orders Dashboard — editor concept

A front-end-only prototype of a low-code app editor, exploring a plain-English
"describe what you want" helper in the JS tab.

> Concept by Thamada Ashish · not affiliated with Appsmith

**No backend and no real AI.** All data, the `getOrders` query and the
"generated" code are hard-coded in `src/data/`.

## What's in it

- Editor shell: top bar, UI / Queries / JS tabs, canvas, Properties panel
- `Table1` on the canvas showing 20 demo orders, bound to `{{getOrders.data}}`
- `getOrders` query with a fake SQL statement and response
- JS tab: a plain-English prompt with three example chips. Picking one shows
  "Writing code…" for 1.5 s, then the code, a one-line explanation and
  Test run / Edit / Discard
- **Reset demo** puts everything back to the start
- Controls that aren't built show a short "not part of this concept yet" note

## Run it

Needs Node 18+.

```sh
npm install
npm run dev
```

Then open http://localhost:5180.

## Where things live

| Path | What |
|---|---|
| `src/data/orders.ts` | The 20 demo orders, the `getOrders` query, the table binding |
| `src/data/aiExamples.ts` | The three examples: prompt, code, explanation, result |
| `src/data/app.ts` | App name, footer note, widget library list |
| `src/components/` | Editor UI |

Built with Vite, React, TypeScript and Tailwind CSS.
