import type { Field } from "payload"

export const spacingField: Field = {
  name: "spacing",
  type: "select",
  defaultValue: "default",
  options: [
    { label: "XL", value: "default" },
    { label: "L", value: "half" },
    { label: "M", value: "medium" },
    { label: "S", value: "compact" },
    { label: "None", value: "none" },
  ],
  admin: {
    description: "Vertical spacing above this block",
  },
}
