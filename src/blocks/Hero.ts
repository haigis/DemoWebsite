import type { Block } from "payload"
import { actionStyleOptions, actionVariantOptions } from "./actionFields"
import { headingLevelField } from "./headingLevelField"
import { spacingField } from "./spacingField"

export const HeroBlock: Block = {
  slug: "hero",
  labels: { singular: "Hero", plural: "Heroes" },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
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
              name: "image",
              type: "upload",
              relationTo: "media",
            },
            {
              name: "actions",
              type: "array",
              maxRows: 3,
              admin: { initCollapsed: true },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", required: true },
                    { name: "href", type: "text" },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    {
                      name: "style",
                      type: "select",
                      defaultValue: "button",
                      options: actionStyleOptions,
                    },
                    {
                      name: "variant",
                      type: "select",
                      defaultValue: "primary",
                      options: actionVariantOptions,
                      admin: {
                        condition: (_data, siblingData) => siblingData?.style === "button",
                      },
                    },
                  ],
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
              name: "variant",
              type: "select",
              defaultValue: "default",
              options: [
                { label: "Default (dark gradient)", value: "default" },
                { label: "Split (image beside text)", value: "split" },
                { label: "Centered (image below)", value: "centered" },
                { label: "Minimal (light background)", value: "minimal" },
              ],
            },
            {
              name: "imagePosition",
              type: "select",
              defaultValue: "right",
              options: [
                { label: "Right", value: "right" },
                { label: "Left", value: "left" },
              ],
              admin: {
                condition: (_data, siblingData) =>
                  siblingData?.variant === "split" || siblingData?.variant === "minimal",
              },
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
            },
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
