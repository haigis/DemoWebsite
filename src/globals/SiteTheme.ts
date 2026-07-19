import type { GlobalConfig } from "payload"

export const SiteTheme: GlobalConfig = {
  slug: "site-theme",
  label: "Site theme",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "colorTheme",
      label: "Colour theme",
      type: "select",
      required: true,
      defaultValue: "indigo",
      options: [
        { label: "Indigo", value: "indigo" },
        { label: "Ocean", value: "ocean" },
        { label: "Forest", value: "forest" },
        { label: "Coral", value: "coral" },
      ],
    },
    {
      name: "colorMode",
      label: "Colour mode",
      type: "select",
      required: true,
      defaultValue: "system",
      options: [
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
        { label: "System", value: "system" },
      ],
    },
  ],
}
