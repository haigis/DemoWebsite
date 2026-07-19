import type { Field } from "payload"

export const actionStyleOptions = [
  { label: "Link", value: "link" },
  { label: "Button", value: "button" },
]

export const actionVariantOptions = [
  { label: "Primary", value: "primary" },
  { label: "Secondary", value: "secondary" },
  { label: "Outline", value: "outline" },
]

export const actionFields: Field[] = [
  {
    type: "row",
    fields: [
      { name: "actionLabel", type: "text" },
      { name: "actionHref", type: "text" },
    ],
  },
  {
    type: "row",
    fields: [
      {
        name: "actionStyle",
        type: "select",
        defaultValue: "link",
        options: actionStyleOptions,
        admin: {
          condition: (_data, siblingData) => !!siblingData?.actionLabel,
        },
      },
      {
        name: "actionVariant",
        type: "select",
        defaultValue: "primary",
        options: actionVariantOptions,
        admin: {
          condition: (_data, siblingData) => siblingData?.actionStyle === "button",
        },
      },
    ],
  },
]
