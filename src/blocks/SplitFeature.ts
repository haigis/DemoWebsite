import type { Block } from "payload"

const iconOptions = [
  "alert-circle", "arrow-right", "book-open", "calendar", "check",
  "check-circle", "chevron-right", "clock", "code", "compass",
  "database", "download", "external-link", "eye", "file-text",
  "filter", "folder", "globe", "heart", "home", "image", "info",
  "layers", "lightbulb", "link", "lock", "mail", "map-pin", "menu",
  "message-circle", "pencil", "phone", "play", "rocket", "search",
  "send", "settings", "share", "shield-check", "sparkles", "star",
  "tag", "trash", "trending-up", "user", "users", "wrench", "x", "zap",
].map((name) => ({ label: name, value: name }))

export const SplitFeatureBlock: Block = {
  slug: "splitFeature",
  labels: { singular: "Split Feature", plural: "Split Features" },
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
    {
      name: "linkLabel",
      type: "text",
    },
    {
      name: "linkHref",
      type: "text",
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 5,
      fields: [
        {
          name: "icon",
          type: "select",
          required: true,
          options: iconOptions,
        },
        { name: "label", type: "text", required: true },
        { name: "body", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
  ],
}
