import type { Block } from "payload"

export const CardGridBlock: Block = {
  slug: "cardGrid",
  labels: { singular: "Card Grid", plural: "Card Grids" },
  fields: [
    {
      name: "sectionTitle",
      type: "text",
      admin: { description: "Optional heading shown above the grid" },
    },
    {
      name: "sectionDescription",
      type: "textarea",
    },
    {
      name: "columns",
      type: "select",
      defaultValue: "3",
      options: [
        { label: "2 Columns", value: "2" },
        { label: "3 Columns", value: "3" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "cards",
      type: "array",
      required: true,
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        {
          name: "tone",
          type: "select",
          defaultValue: "default",
          options: [
            { label: "Default", value: "default" },
            { label: "Alt", value: "alt" },
            { label: "Muted", value: "muted" },
            { label: "Elevated", value: "elevated" },
          ],
        },
        { name: "linkLabel", type: "text" },
        { name: "linkHref", type: "text" },
      ],
    },
  ],
}
