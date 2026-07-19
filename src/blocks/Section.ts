import type { Block } from "payload"
import { headingLevelField } from "./headingLevelField"
import { spacingField } from "./spacingField"

export const SectionBlock: Block = {
  slug: "section",
  labels: { singular: "Section", plural: "Sections" },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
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
              type: "textarea",
              admin: { description: "Body text below the heading" },
            },
          ],
        },
        {
          label: "Style",
          fields: [
            spacingField,
          ],
        },
        {
          label: "Semantics & Accessibility",
          fields: [
            headingLevelField,
          ],
        },
      ],
    },
  ],
}
