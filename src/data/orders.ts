// Demo orders and the fake query that "returns" them. Static only.

export type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Pending" | "Cancelled";

export type Order = {
  orderId: string;
  customer: string;
  amount: number; // in rupees
  date: string; // ISO yyyy-mm-dd
  status: OrderStatus;
};

export const orders: Order[] = [
  { orderId: "ORD-1001", customer: "Priya Sharma", amount: 4599, date: "2026-12-18", status: "Delivered" },
  { orderId: "ORD-1002", customer: "Rahul Verma", amount: 12850, date: "2026-12-18", status: "Shipped" },
  { orderId: "ORD-1003", customer: "Ananya Iyer", amount: 899, date: "2026-12-17", status: "Delivered" },
  { orderId: "ORD-1004", customer: "Vikram Singh", amount: 23400, date: "2026-12-17", status: "Processing" },
  { orderId: "ORD-1005", customer: "Sneha Reddy", amount: 3250, date: "2026-12-16", status: "Pending" },
  { orderId: "ORD-1006", customer: "Arjun Nair", amount: 7499, date: "2026-12-16", status: "Delivered" },
  { orderId: "ORD-1007", customer: "Kavya Menon", amount: 1999, date: "2026-12-15", status: "Cancelled" },
  { orderId: "ORD-1008", customer: "Rohan Gupta", amount: 15600, date: "2026-12-15", status: "Shipped" },
  { orderId: "ORD-1009", customer: "Meera Joshi", amount: 2749, date: "2026-12-14", status: "Delivered" },
  { orderId: "ORD-1010", customer: "Aditya Rao", amount: 9999, date: "2026-12-14", status: "Processing" },
  { orderId: "ORD-1011", customer: "Ishita Kapoor", amount: 5320, date: "2026-12-13", status: "Delivered" },
  { orderId: "ORD-1012", customer: "Karan Mehta", amount: 680, date: "2026-12-13", status: "Pending" },
  { orderId: "ORD-1013", customer: "Divya Pillai", amount: 18250, date: "2026-12-12", status: "Shipped" },
  { orderId: "ORD-1014", customer: "Siddharth Das", amount: 3999, date: "2026-12-12", status: "Delivered" },
  { orderId: "ORD-1015", customer: "Neha Kulkarni", amount: 11200, date: "2026-12-11", status: "Cancelled" },
  { orderId: "ORD-1016", customer: "Aman Chauhan", amount: 2150, date: "2026-12-11", status: "Delivered" },
  { orderId: "ORD-1017", customer: "Pooja Bhat", amount: 6875, date: "2026-12-10", status: "Shipped" },
  { orderId: "ORD-1018", customer: "Harsh Patel", amount: 31500, date: "2026-12-10", status: "Processing" },
  { orderId: "ORD-1019", customer: "Ritu Saxena", amount: 1450, date: "2026-12-09", status: "Delivered" },
  { orderId: "ORD-1020", customer: "Manish Tiwari", amount: 8420, date: "2026-12-09", status: "Pending" },
];

export const getOrdersQuery = {
  name: "getOrders",
  datasource: "orders_db (PostgreSQL)",
  runOnPageLoad: true,
  sql: `SELECT
  order_id   AS "orderId",
  customer   AS "customer",
  amount_inr AS "amount",
  order_date AS "date",
  status     AS "status"
FROM public.orders
ORDER BY order_date DESC
LIMIT 20;`,
  responseTimeMs: 84,
  data: orders,
};

export const tableWidget = {
  name: "Table1",
  tableData: "{{getOrders.data}}",
  columns: [
    { key: "orderId", label: "Order ID" },
    { key: "customer", label: "Customer" },
    { key: "amount", label: "Amount (₹)" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
  ] as const,
};
