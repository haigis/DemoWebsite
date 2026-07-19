import type { Field } from "payload"

const headingOptions = [
  { label: "Auto", value: "" },
  { label: "H1", value: "h1" },
  { label: "H2", value: "h2" },
  { label: "H3", value: "h3" },
  { label: "H4", value: "h4" },
  { label: "H5", value: "h5" },
  { label: "H6", value: "h6" },
]

export const headingLevelField: Field = {
  name: "headingLevel",
  type: "select",
  defaultValue: "",
  options: headingOptions,
  admin: {
    description: "Section heading level (default: H2, Hero: H1)",
  },
}

export const cardHeadingLevelField: Field = {
  name: "cardHeadingLevel",
  type: "select",
  defaultValue: "",
  options: headingOptions,
  admin: {
    description: "Card heading level (default: H3)",
  },
}
