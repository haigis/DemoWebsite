import type { Block } from "payload"

export const SectionBlock: Block = {
  slug: "section",
  labels: { singular: "Section", plural: "Sections" },
  fields: [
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
