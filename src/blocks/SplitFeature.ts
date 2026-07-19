import type { Block } from "payload"
import { iconOptions } from "./iconOptions"
import { spacingField } from "./spacingField"

export const SplitFeatureBlock: Block = {
  slug: "splitFeature",
  labels: { singular: "Split Feature", plural: "Split Features" },
  fields: [
    spacingField,
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "linkLabel",
      type: "text",
    },
    {
      name: "linkHref",
      type: "text",
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 5,
      fields: [
        {
          name: "icon",
          type: "select",
          required: true,
          options: iconOptions,
        },
        { name: "label", type: "text", required: true },
        { name: "body", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
  ],
}
