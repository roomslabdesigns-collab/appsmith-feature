// All prototype data is hard-coded here. No backend.

export const appMeta = {
  appName: "Orders Dashboard",
  workspace: "Ops workspace",
  currentPage: "Page1",
  environment: "Production",
  footerNote: "Concept by Thamada Ashish · not affiliated with Appsmith",
};

export type WidgetItem = { name: string; glyph: string };
export type WidgetGroup = { title: string; items: WidgetItem[] };

// Static widget library shown in the UI tab (display only for now).
export const widgetGroups: WidgetGroup[] = [
  {
    title: "Suggested",
    items: [
      { name: "Table", glyph: "table" },
      { name: "Input", glyph: "input" },
      { name: "Text", glyph: "text" },
      { name: "Select", glyph: "select" },
    ],
  },
  {
    title: "Buttons",
    items: [
      { name: "Button", glyph: "button" },
      { name: "Icon button", glyph: "plus" },
      { name: "Menu button", glyph: "menu" },
    ],
  },
  {
    title: "Display",
    items: [
      { name: "Card", glyph: "card" },
      { name: "Chart", glyph: "chart" },
      { name: "Stats Box", glyph: "stats" },
      { name: "List", glyph: "list" },
    ],
  },
  {
    title: "Layout",
    items: [
      { name: "Container", glyph: "container" },
      { name: "Form", glyph: "form" },
      { name: "Modal", glyph: "modal" },
      { name: "Tabs", glyph: "tabs" },
    ],
  },
];

export const canvasSizes = ["Fluid", "Desktop", "Tablet landscape", "Tablet", "Mobile"] as const;
