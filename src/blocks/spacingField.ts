import type { Field } from "payload"

export const spacingField: Field = {
  name: "spacing",
  type: "select",
  defaultValue: "default",
  options: [
    { label: "Default", value: "default" },
    { label: "Compact (tight stack)", value: "compact" },
    { label: "None (no gap)", value: "none" },
  ],
  admin: {
    position: "sidebar",
    description: "Vertical spacing above this block",
  },
}
