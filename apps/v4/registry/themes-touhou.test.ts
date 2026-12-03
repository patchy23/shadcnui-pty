import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"

import { BASE_COLORS } from "./base-colors"
import {
  DEFAULT_CONFIG,
  getTheme,
  getThemesForBaseColor,
  THEMES,
} from "./config"
import { THEMES as OFFICIAL_THEMES } from "./themes"
import {
  TOUHOU_KOUMAKYOU_FONT_STYLESHEET,
  TOUHOU_KOUMAKYOU_THEME_CLASS,
  TOUHOU_KOUMAKYOU_THEME_NAME,
  TOUHOU_THEMES,
} from "./themes-touhou"

const cssPath = join(
  dirname(fileURLToPath(import.meta.url)),
  "../app/theme-touhou-koumakyou.css"
)

describe("touhou koumakyou theme", () => {
  const theme = TOUHOU_THEMES[0]

  it("keeps the official default design system on Nova and Neutral", () => {
    expect(DEFAULT_CONFIG.style).toBe("nova")
    expect(DEFAULT_CONFIG.theme).toBe("neutral")
    expect(DEFAULT_CONFIG.baseColor).toBe("neutral")
    expect(DEFAULT_CONFIG.chartColor).toBe("neutral")
    expect(DEFAULT_CONFIG.iconLibrary).toBe("lucide")
    expect(DEFAULT_CONFIG.font).toBe("inter")
    expect(DEFAULT_CONFIG.radius).toBe("default")
  })

  it("registers the theme without making it a base color", () => {
    expect(
      THEMES.some((item) => item.name === TOUHOU_KOUMAKYOU_THEME_NAME)
    ).toBe(true)
    expect(
      OFFICIAL_THEMES.some((item) => item.name === TOUHOU_KOUMAKYOU_THEME_NAME)
    ).toBe(false)
    expect(
      BASE_COLORS.some((item) => item.name === TOUHOU_KOUMAKYOU_THEME_NAME)
    ).toBe(false)
    expect(
      getThemesForBaseColor("neutral").some(
        (item) => item.name === TOUHOU_KOUMAKYOU_THEME_NAME
      )
    ).toBe(true)
    expect(getTheme(TOUHOU_KOUMAKYOU_THEME_NAME)?.title).toBe("紅魔郷")
  })

  it("uses the documented oklch tokens, radius, and class name", () => {
    expect(theme.name).toBe(TOUHOU_KOUMAKYOU_THEME_NAME)
    expect(TOUHOU_KOUMAKYOU_THEME_CLASS).toBe("theme-touhou-koumakyou")
    expect(theme.cssVars.light.background).toBe("oklch(0.992 0.030 104.905)")
    expect(theme.cssVars.light.foreground).toBe("oklch(0.160 0.066 352.206)")
    expect(theme.cssVars.light.primary).toBe("oklch(0.456 0.181 29.297)")
    expect(theme.cssVars.light.accent).toBe("oklch(0.913 0.121 91.980)")
    expect(theme.cssVars.light.radius).toBe("0.25rem")
    expect(theme.cssVars.dark.background).toBe("oklch(0.000 0.000 0.000)")
    expect(theme.cssVars.dark.foreground).toBe("oklch(0.915 0.028 67.470)")
    expect(theme.cssVars.dark.primary).toBe("oklch(0.456 0.181 29.297)")
    expect(theme.cssVars.dark.accent).toBe("oklch(0.867 0.071 17.560)")
    expect(theme.cssVars.dark.border).toBe("oklch(0.915 0.028 67.470 / 40%)")
    expect(theme.cssVars.dark.input).toBe("oklch(0.915 0.028 67.470 / 48%)")
    expect(theme.cssVars.dark.ring).toBe("oklch(0.913 0.121 91.980)")
  })

  it("ships a CSS class with the same tokens and font stack", () => {
    const css = readFileSync(cssPath, "utf8")

    expect(css).toContain(".theme-touhou-koumakyou")
    expect(css).toContain(".dark .theme-touhou-koumakyou")
    expect(css).toContain(
      '--font-sans: "BIZ UDPGothic", "Noto Sans SC", "Noto Sans JP", ui-sans-serif'
    )
    expect(css).toContain(
      '--font-heading: "Zen Maru Gothic", "Noto Sans SC", "M PLUS Rounded 1c"'
    )
    expect(css).toContain(
      '--font-mono: "IBM Plex Mono", "BIZ UDPGothic", ui-monospace, monospace'
    )
    expect(css).toContain("--radius: 0.25rem")
    expect(css).toContain("--background: oklch(0.992 0.030 104.905)")
    expect(css).toContain("--background: oklch(0.000 0.000 0.000)")
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain("family=BIZ+UDPGothic")
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain("family=Zen+Maru+Gothic")
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain("family=Noto+Sans+SC")
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain("family=Noto+Sans+JP")
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain(
      "family=M+PLUS+Rounded+1c"
    )
    expect(TOUHOU_KOUMAKYOU_FONT_STYLESHEET).toContain("family=IBM+Plex+Mono")
  })
})
