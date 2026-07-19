import type { ReactNode } from "react"

import { RootLayout, handleServerFunctions } from "@payloadcms/next/layouts"
import config from "@/payload.config"
import { importMap } from "./admin/importMap"

import "@payloadcms/next/css"

import type { ServerFunctionClient } from "payload"

const serverFunction: ServerFunctionClient = async (args) => {
  "use server"
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

type Args = {
  children: ReactNode
}

const Layout = ({ children }: Args) => {
  return (
    <RootLayout
      config={config}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  )
}

export default Layout
