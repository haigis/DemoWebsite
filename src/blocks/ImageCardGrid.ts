import type { Block } from "payload"

export const ImageCardGridBlock: Block = {
  slug: "imageCardGrid",
  labels: { singular: "Image Card Grid", plural: "Image Card Grids" },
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
        { name: "body", type: "textarea", required: true },
        { name: "actionLabel", type: "text" },
        { name: "actionHref", type: "text" },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
        },
      ],
    },
  ],
}
