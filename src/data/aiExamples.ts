// Fake "AI" answers. No model is called: the chosen example is matched and
// its hard-coded code, explanation and result are shown.
// "Today" in this prototype is 19 Dec 2026.

import type { Order } from "./orders";

export type AiResult =
  | { kind: "rows"; summary: string; rows: Pick<Order, "orderId" | "customer" | "amount" | "date" | "status">[] }
  | { kind: "counts"; summary: string; counts: { label: string; value: number }[] }
  | { kind: "highlight"; summary: string; rows: Pick<Order, "orderId" | "customer" | "amount" | "date" | "status">[] };

export type AiExample = {
  id: string;
  prompt: string;
  functionName: string;
  code: string;
  explanation: string;
  result: AiResult;
};

export const aiExamples: AiExample[] = [
  {
    id: "big-last-week",
    prompt: "Show only orders above ₹10,000 from last week",
    functionName: "bigOrdersLastWeek",
    code: `export default {
  bigOrdersLastWeek () {
    const today = new Date("2026-12-19");
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);

    return getOrders.data.filter(order =>
      order.amount > 10000 && new Date(order.date) >= weekAgo
    );
  }
}`,
    explanation: "Keeps orders worth more than ₹10,000 that were placed in the 7 days before today (12–18 Dec).",
    result: {
      kind: "rows",
      summary: "4 of 20 orders match",
      rows: [
        { orderId: "ORD-1002", customer: "Rahul Verma", amount: 12850, date: "2026-12-18", status: "Shipped" },
        { orderId: "ORD-1004", customer: "Vikram Singh", amount: 23400, date: "2026-12-17", status: "Processing" },
        { orderId: "ORD-1008", customer: "Rohan Gupta", amount: 15600, date: "2026-12-15", status: "Shipped" },
        { orderId: "ORD-1013", customer: "Divya Pillai", amount: 18250, date: "2026-12-12", status: "Shipped" },
      ],
    },
  },
  {
    id: "count-by-status",
    prompt: "Count orders by status",
    functionName: "countByStatus",
    code: `export default {
  countByStatus () {
    // Returns e.g. { Delivered: 8, Shipped: 4, ... }
    return getOrders.data.reduce((counts, order) => {
      counts[order.status] = (counts[order.status] || 0) + 1;
      return counts;
    }, {});
  }
}`,
    explanation: "Goes through every order once and adds 1 to the count for its status.",
    result: {
      kind: "counts",
      summary: "5 statuses · 20 orders",
      counts: [
        { label: "Delivered", value: 8 },
        { label: "Shipped", value: 4 },
        { label: "Processing", value: 3 },
        { label: "Pending", value: 3 },
        { label: "Cancelled", value: 2 },
      ],
    },
  },
  {
    id: "late-red",
    prompt: "Highlight late orders in red",
    functionName: "rowColor",
    code: `export default {
  // Late = still open and placed more than 5 days ago
  isLate (order) {
    const cutoff = new Date("2026-12-14");
    const open = !["Delivered", "Cancelled"].includes(order.status);
    return open && new Date(order.date) < cutoff;
  },

  // Use in Table1 → Style → Row background: {{JSObject1.rowColor(currentRow)}}
  rowColor (order) {
    return this.isLate(order) ? "#FDECEC" : "";
  }
}`,
    explanation: "Marks an order as late if it isn't delivered or cancelled and was placed more than 5 days ago, then colours its row red.",
    result: {
      kind: "highlight",
      summary: "5 of 20 rows would turn red",
      rows: [
        { orderId: "ORD-1012", customer: "Karan Mehta", amount: 680, date: "2026-12-13", status: "Pending" },
        { orderId: "ORD-1013", customer: "Divya Pillai", amount: 18250, date: "2026-12-12", status: "Shipped" },
        { orderId: "ORD-1017", customer: "Pooja Bhat", amount: 6875, date: "2026-12-10", status: "Shipped" },
        { orderId: "ORD-1018", customer: "Harsh Patel", amount: 31500, date: "2026-12-10", status: "Processing" },
        { orderId: "ORD-1020", customer: "Manish Tiwari", amount: 8420, date: "2026-12-09", status: "Pending" },
      ],
    },
  },
];

export const WRITING_DELAY_MS = 1500;

/** Match free text to one of a list of examples (case/space/punctuation-insensitive). */
export function matchPrompt<T extends { prompt: string }>(list: T[], text: string): T | undefined {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9₹]+/g, " ").trim();
  const t = norm(text);
  return list.find((e) => norm(e.prompt) === t);
}

export const matchExample = (text: string) => matchPrompt(aiExamples, text);
