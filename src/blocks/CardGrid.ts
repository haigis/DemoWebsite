import type { Block } from "payload"
import { actionFields } from "./actionFields"
import { headingLevelField, cardHeadingLevelField } from "./headingLevelField"
import { iconOptions } from "./iconOptions"
import { spacingField } from "./spacingField"

export const CardGridBlock: Block = {
  slug: "cardGrid",
  labels: { singular: "Card Grid", plural: "Card Grids" },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            {
              name: "sectionTitle",
              type: "text",
              admin: { description: "Optional heading above the grid" },
            },
            {
              name: "sectionDescription",
              type: "textarea",
              admin: {
                condition: (_data, siblingData) => !!siblingData?.sectionTitle,
              },
            },
            {
              name: "cards",
              type: "array",
              required: true,
              admin: { initCollapsed: true },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "image",
                      type: "upload",
                      relationTo: "media",
                    },
                    {
                      name: "icon",
                      type: "select",
                      options: iconOptions,
                    },
                  ],
                },
                {
                  name: "eyebrow",
                  type: "text",
                  admin: { description: "Tag shown as a chip" },
                },
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
                ...actionFields,
              ],
            },
          ],
        },
        {
          label: "Style",
          fields: [
            spacingField,
            {
              name: "columns",
              type: "select",
              defaultValue: "3",
              options: [
                { label: "1 Column (Banner)", value: "1" },
                { label: "2 Columns", value: "2" },
                { label: "3 Columns", value: "3" },
                { label: "4 Columns", value: "4" },
              ],
            },
            {
              name: "showImages",
              type: "checkbox",
              defaultValue: true,
              admin: {
                description: "Uncheck to hide images; cards without an image or icon get a placeholder gradient",
              },
            },
            {
              name: "iconPosition",
              label: "Icon position",
              type: "select",
              defaultValue: "top",
              options: [
                { label: "Top", value: "top" },
                { label: "Left", value: "left" },
                { label: "Right", value: "right" },
              ],
            },
            {
              name: "imagePosition",
              label: "Image position",
              type: "select",
              defaultValue: "top",
              options: [
                { label: "Top", value: "top" },
                { label: "Left", value: "left" },
                { label: "Right", value: "right" },
              ],
              admin: {
                condition: (_, siblingData) => siblingData?.columns === "1",
              },
            },
            {
              name: "linkPosition",
              label: "Action position",
              type: "select",
              defaultValue: "below",
              options: [
                { label: "Below", value: "below" },
                { label: "Left", value: "left" },
                { label: "Right", value: "right" },
              ],
              admin: {
                condition: (_, siblingData) => siblingData?.columns === "1",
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
