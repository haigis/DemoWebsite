import type { Block } from "payload"
import { actionFields } from "./actionFields"
import { headingLevelField } from "./headingLevelField"
import { iconOptions } from "./iconOptions"
import { spacingField } from "./spacingField"

export const SplitFeatureBlock: Block = {
  slug: "splitFeature",
  labels: { singular: "Split Feature", plural: "Split Features" },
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
              required: true,
            },
            {
              name: "description",
              type: "textarea",
              required: true,
            },
            ...actionFields,
            {
              name: "items",
              type: "array",
              required: true,
              minRows: 1,
              maxRows: 5,
              admin: { initCollapsed: true },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "icon",
                      type: "select",
                      required: true,
                      options: iconOptions,
                    },
                    { name: "label", type: "text", required: true },
                  ],
                },
                { name: "body", type: "text", required: true },
                { name: "href", type: "text" },
              ],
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
