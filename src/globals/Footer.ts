import type { GlobalConfig } from "payload"

export const Footer: GlobalConfig = {
  slug: "footer",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "brand",
      type: "text",
      required: true,
      defaultValue: "Site Name",
    },
    {
      name: "tagline",
      type: "text",
    },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "id", type: "text", required: true },
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
  ],
}
