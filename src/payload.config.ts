import { buildConfig } from "payload"
import { mongooseAdapter } from "@payloadcms/db-mongodb"
import { lexicalEditor } from "@payloadcms/richtext-lexical"
import path from "path"
import { fileURLToPath } from "url"

import { Users } from "./collections/Users"
import { Customers } from "./collections/Customers"
import { Pages } from "./collections/Pages"
import { Media } from "./collections/Media"
import { Header } from "./globals/Header"
import { Footer } from "./globals/Footer"
import { SiteTheme } from "./globals/SiteTheme"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Customers, Pages, Media],
  globals: [Header, Footer, SiteTheme],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    url: process.env.MONGODB_URI || "",
  }),
  sharp: (await import("sharp")).default,
})
