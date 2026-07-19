import type { Block } from "payload"
import { spacingField } from "./spacingField"

export const HeroBlock: Block = {
  slug: "hero",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    spacingField,
    {
      name: "chip",
      type: "text",
      admin: { description: "Small pill label above the title" },
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
    },
    {
      name: "actions",
      type: "array",
      maxRows: 3,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
        {
          name: "variant",
          type: "select",
          defaultValue: "primary",
          options: [
            { label: "Primary", value: "primary" },
            { label: "Secondary", value: "secondary" },
          ],
        },
      ],
    },
    {
      name: "width",
      type: "select",
      defaultValue: "10",
      options: [
        { label: "Narrow (8 cols)", value: "8" },
        { label: "Default (10 cols)", value: "10" },
        { label: "Full (12 cols)", value: "12" },
      ],
      admin: { position: "sidebar" },
    },
  ],
}
