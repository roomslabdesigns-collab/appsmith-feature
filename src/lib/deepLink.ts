import type { LeftTab } from "../components/LeftPanel";
import { aiExamples, type AiExample } from "../data/aiExamples";
import { sqlExamples, type SqlExample } from "../data/sqlExamples";

/**
 * Optional URL parameters to open the prototype in a given state, e.g. for demos
 * and screenshots:
 *   ?tab=ui|queries|js
 *   ?tab=js&example=big-last-week|count-by-status|late-red          (picks a JS chip)
 *   ?tab=queries&example=sql-big-last-week|sql-sales-by-status|sql-top-customers
 *   ...&run=1                                                        (also clicks Test run)
 */
export type DeepLink = { tab: LeftTab; example?: AiExample; sqlExample?: SqlExample; run: boolean };

export function readDeepLink(): DeepLink {
  const p = new URLSearchParams(window.location.search);
  const t = p.get("tab");
  const id = p.get("example");
  const example = aiExamples.find((e) => e.id === id);
  const sqlExample = sqlExamples.find((e) => e.id === id);
  const tab: LeftTab = example ? "js" : sqlExample ? "queries" : t === "queries" || t === "js" ? t : "ui";
  return { tab, example, sqlExample, run: p.get("run") === "1" };
}
