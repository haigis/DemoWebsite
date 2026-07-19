import type { Block } from "payload"
import { actionFields, actionStyleOptions, actionVariantOptions } from "./actionFields"
import { headingLevelField, cardHeadingLevelField } from "./headingLevelField"
import { iconOptions } from "./iconOptions"
import { spacingField } from "./spacingField"

const checklistFields = [
  {
    type: "row" as const,
    fields: [
      {
        name: "icon",
        type: "select" as const,
        required: true,
        defaultValue: "check",
        options: iconOptions,
      },
      { name: "label", type: "text" as const, required: true },
    ],
  },
]

export const SplitPanelBlock: Block = {
  slug: "splitPanel",
  labels: { singular: "Split Panel", plural: "Split Panels" },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Left Panel",
          fields: [
            {
              name: "title",
              type: "text",
              required: true,
            },
            {
              name: "description",
              type: "textarea",
            },
            {
              name: "items",
              label: "Checklist",
              type: "array",
              maxRows: 8,
              admin: { initCollapsed: true },
              fields: checklistFields,
            },
            ...actionFields,
          ],
        },
        {
          label: "Image",
          fields: [
            {
              name: "image",
              type: "upload",
              relationTo: "media",
              admin: { description: "Background image shown behind the right card" },
            },
          ],
        },
        {
          label: "Right Card",
          fields: [
            {
              name: "cardTitle",
              type: "text",
            },
            {
              name: "cardDescription",
              type: "textarea",
            },
            {
              name: "cardItems",
              label: "Checklist",
              type: "array",
              maxRows: 6,
              admin: { initCollapsed: true },
              fields: checklistFields,
            },
            {
              type: "row",
              fields: [
                { name: "cardActionLabel", type: "text" },
                { name: "cardActionHref", type: "text" },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "cardActionStyle",
                  type: "select",
                  defaultValue: "button",
                  options: actionStyleOptions,
                  admin: {
                    condition: (_data, siblingData) => !!siblingData?.cardActionLabel,
                  },
                },
                {
                  name: "cardActionVariant",
                  type: "select",
                  defaultValue: "primary",
                  options: actionVariantOptions,
                  admin: {
                    condition: (_data, siblingData) => siblingData?.cardActionStyle === "button",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "Style",
          fields: [
            spacingField,
            {
              name: "tone",
              type: "select",
              defaultValue: "default",
              options: [
                { label: "Light", value: "default" },
                { label: "Dark", value: "dark" },
                { label: "Brand", value: "primary" },
              ],
            },
            {
              name: "listLayout",
              label: "Checklist layout",
              type: "select",
              defaultValue: "below",
              options: [
                { label: "Below text", value: "below" },
                { label: "Beside text (1/3 width)", value: "beside" },
              ],
              admin: {
                description: "Where the left panel checklist appears relative to the heading and description",
              },
            },
          ],
        },
        {
          label: "Semantics & Accessibility",
          fields: [
            {
              type: "row",
              fields: [
                headingLevelField,
                cardHeadingLevelField,
              ],
            },
          ],
        },
      ],
    },
  ],
}
