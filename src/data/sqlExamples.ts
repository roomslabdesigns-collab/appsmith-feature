// Fake "AI" answers for the Queries tab. No model is called: the chosen example
// is matched and its hard-coded SQL, explanation and result are shown.
// Results are worked out from the 20 demo orders in orders.ts.
// "Today" in this prototype is 19 Dec 2026.

export type SqlColumn = {
  key: string;
  label: string;
  format?: "id" | "inr" | "date" | "status" | "number";
};

export type SqlResult = {
  summary: string;
  responseTimeMs: number;
  columns: SqlColumn[];
  rows: Record<string, string | number>[];
};

export type SqlExample = {
  id: string;
  prompt: string;
  sql: string;
  explanation: string;
  result: SqlResult;
};

const orderColumns: SqlColumn[] = [
  { key: "orderId", label: "orderId", format: "id" },
  { key: "customer", label: "customer" },
  { key: "amount", label: "amount", format: "inr" },
  { key: "date", label: "date", format: "date" },
  { key: "status", label: "status", format: "status" },
];

export const sqlExamples: SqlExample[] = [
  {
    id: "sql-big-last-week",
    prompt: "Orders above ₹10,000 from last week",
    sql: `SELECT
  order_id   AS "orderId",
  customer   AS "customer",
  amount_inr AS "amount",
  order_date AS "date",
  status     AS "status"
FROM public.orders
WHERE amount_inr > 10000
  -- last week = the 7 days before today
  AND order_date >= CURRENT_DATE - INTERVAL '7 days'
ORDER BY order_date DESC;`,
    explanation: "Keeps orders worth more than ₹10,000 placed in the 7 days before today (12–18 Dec), newest first.",
    result: {
      summary: "4 records",
      responseTimeMs: 41,
      columns: orderColumns,
      rows: [
        { orderId: "ORD-1002", customer: "Rahul Verma", amount: 12850, date: "2026-12-18", status: "Shipped" },
        { orderId: "ORD-1004", customer: "Vikram Singh", amount: 23400, date: "2026-12-17", status: "Processing" },
        { orderId: "ORD-1008", customer: "Rohan Gupta", amount: 15600, date: "2026-12-15", status: "Shipped" },
        { orderId: "ORD-1013", customer: "Divya Pillai", amount: 18250, date: "2026-12-12", status: "Shipped" },
      ],
    },
  },
  {
    id: "sql-sales-by-status",
    prompt: "Total sales by status",
    sql: `SELECT
  status          AS "status",
  COUNT(*)        AS "orders",
  SUM(amount_inr) AS "total"
FROM public.orders
GROUP BY status
ORDER BY "total" DESC;`,
    explanation: "Groups the orders by status, then counts them and adds up their amounts. The biggest total comes first.",
    result: {
      summary: "5 records",
      responseTimeMs: 37,
      columns: [
        { key: "status", label: "status", format: "status" },
        { key: "orders", label: "orders", format: "number" },
        { key: "total", label: "total", format: "inr" },
      ],
      rows: [
        { status: "Processing", orders: 3, total: 64899 },
        { status: "Shipped", orders: 4, total: 53575 },
        { status: "Delivered", orders: 8, total: 28665 },
        { status: "Cancelled", orders: 2, total: 13199 },
        { status: "Pending", orders: 3, total: 12350 },
      ],
    },
  },
  {
    id: "sql-top-customers",
    prompt: "Top 5 customers by order value",
    sql: `SELECT
  customer        AS "customer",
  COUNT(*)        AS "orders",
  SUM(amount_inr) AS "total"
FROM public.orders
WHERE status <> 'Cancelled'
GROUP BY customer
ORDER BY "total" DESC
LIMIT 5;`,
    explanation: "Adds up each customer's orders, leaving out cancelled ones, and keeps the 5 customers who spent the most.",
    result: {
      summary: "5 records",
      responseTimeMs: 46,
      columns: [
        { key: "customer", label: "customer" },
        { key: "orders", label: "orders", format: "number" },
        { key: "total", label: "total", format: "inr" },
      ],
      rows: [
        { customer: "Harsh Patel", orders: 1, total: 31500 },
        { customer: "Vikram Singh", orders: 1, total: 23400 },
        { customer: "Divya Pillai", orders: 1, total: 18250 },
        { customer: "Rohan Gupta", orders: 1, total: 15600 },
        { customer: "Rahul Verma", orders: 1, total: 12850 },
      ],
    },
  },
];
