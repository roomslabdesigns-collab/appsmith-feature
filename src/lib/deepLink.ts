import type { LeftTab } from "../components/LeftPanel";
import { aiExamples, type AiExample } from "../data/aiExamples";

/**
 * Optional URL parameters to open the prototype in a given state, e.g. for demos
 * and screenshots:
 *   ?tab=ui|queries|js
 *   ?tab=js&example=big-last-week|count-by-status|late-red   (picks a chip)
 *   ...&run=1                                                 (also clicks Test run)
 */
export type DeepLink = { tab: LeftTab; example?: AiExample; run: boolean };

export function readDeepLink(): DeepLink {
  const p = new URLSearchParams(window.location.search);
  const t = p.get("tab");
  const tab: LeftTab = t === "queries" || t === "js" ? t : "ui";
  const example = aiExamples.find((e) => e.id === p.get("example"));
  return { tab: example ? "js" : tab, example, run: p.get("run") === "1" };
}
