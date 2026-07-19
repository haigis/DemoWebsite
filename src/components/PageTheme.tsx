import type { ReactNode } from "react"
import {
  ThemeProvider,
  type ColorTheme,
  type ThemeMode,
} from "@haigis/component-library"

type PageThemeProps = {
  children: ReactNode
  theme?: ColorTheme | "inherit" | null
  mode?: ThemeMode | null
}

export function PageTheme({
  children,
  theme,
  mode = "system",
}: PageThemeProps) {
  if (!theme || theme === "inherit") {
    return <>{children}</>
  }

  return (
    <ThemeProvider theme={theme} mode={mode || "system"} className="flex min-h-full flex-1 flex-col">
      {children}
    </ThemeProvider>
  )
}
