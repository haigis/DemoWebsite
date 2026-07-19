import type { GlobalConfig } from "payload"

export const Header: GlobalConfig = {
  slug: "header",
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
      name: "brandHref",
      type: "text",
      defaultValue: "/",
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
