import type { Block } from "payload"
import { spacingField } from "./spacingField"

export const SectionBlock: Block = {
  slug: "section",
  labels: { singular: "Section", plural: "Sections" },
  fields: [
    spacingField,
    {
      name: "title",
      type: "text",
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "content",
      type: "richText",
    },
  ],
}
