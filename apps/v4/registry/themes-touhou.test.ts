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
  getTouhouThemeOption,
  TOUHOU_EIYASHOU_FONT_STYLESHEET,
  TOUHOU_EIYASHOU_ICON_LIBRARY,
  TOUHOU_EIYASHOU_THEME_CLASS,
  TOUHOU_EIYASHOU_THEME_NAME,
  TOUHOU_FUUJINROKU_FONT_STYLESHEET,
  TOUHOU_FUUJINROKU_ICON_LIBRARY,
  TOUHOU_FUUJINROKU_THEME_CLASS,
  TOUHOU_FUUJINROKU_THEME_NAME,
  TOUHOU_KOUMAKYOU_FONT_STYLESHEET,
  TOUHOU_KOUMAKYOU_ICON_LIBRARY,
  TOUHOU_KOUMAKYOU_THEME_CLASS,
  TOUHOU_KOUMAKYOU_THEME_NAME,
  TOUHOU_PATCHOULI_FONT_STYLESHEET,
  TOUHOU_PATCHOULI_ICON_LIBRARY,
  TOUHOU_PATCHOULI_THEME_CLASS,
  TOUHOU_PATCHOULI_THEME_NAME,
  TOUHOU_THEMES,
} from "./themes-touhou"

const appDir = join(dirname(fileURLToPath(import.meta.url)), "../app")
const koumakyouCssPath = join(appDir, "theme-touhou-koumakyou.css")
const eiyashouCssPath = join(appDir, "theme-touhou-eiyashou.css")
const fuujinrokuCssPath = join(appDir, "theme-touhou-fuujinroku.css")
const patchouliCssPath = join(appDir, "theme-touhou-patchouli.css")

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
    const css = readFileSync(koumakyouCssPath, "utf8")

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

describe("touhou eiyashou and fuujinroku themes", () => {
  const eiyashou = TOUHOU_THEMES.find(
    (item) => item.name === TOUHOU_EIYASHOU_THEME_NAME
  )
  const fuujinroku = TOUHOU_THEMES.find(
    (item) => item.name === TOUHOU_FUUJINROKU_THEME_NAME
  )

  it("registers both themes as extras without changing official themes or defaults", () => {
    expect(DEFAULT_CONFIG.style).toBe("nova")
    expect(DEFAULT_CONFIG.theme).toBe("neutral")
    expect(DEFAULT_CONFIG.iconLibrary).toBe("lucide")
    expect(TOUHOU_THEMES.map((item) => item.name)).toEqual([
      TOUHOU_KOUMAKYOU_THEME_NAME,
      TOUHOU_EIYASHOU_THEME_NAME,
      TOUHOU_FUUJINROKU_THEME_NAME,
      TOUHOU_PATCHOULI_THEME_NAME,
    ])

    for (const name of [
      TOUHOU_EIYASHOU_THEME_NAME,
      TOUHOU_FUUJINROKU_THEME_NAME,
    ] as const) {
      expect(THEMES.some((item) => item.name === name)).toBe(true)
      expect(OFFICIAL_THEMES.some((item) => item.name === name)).toBe(false)
      expect(BASE_COLORS.some((item) => item.name === name)).toBe(false)
      expect(
        getThemesForBaseColor("neutral").some((item) => item.name === name)
      ).toBe(true)
    }

    expect(getTheme(TOUHOU_EIYASHOU_THEME_NAME)?.title).toBe("永夜抄")
    expect(getTheme(TOUHOU_FUUJINROKU_THEME_NAME)?.title).toBe("風神録")
    expect(getTheme(TOUHOU_KOUMAKYOU_THEME_NAME)?.title).toBe("紅魔郷")
  })

  it("keeps documented preview options for class, icon library, and radius", () => {
    expect(getTouhouThemeOption(TOUHOU_KOUMAKYOU_THEME_NAME)).toEqual({
      className: TOUHOU_KOUMAKYOU_THEME_CLASS,
      iconLibrary: TOUHOU_KOUMAKYOU_ICON_LIBRARY,
      radius: "default",
    })
    expect(getTouhouThemeOption(TOUHOU_EIYASHOU_THEME_NAME)).toEqual({
      className: TOUHOU_EIYASHOU_THEME_CLASS,
      iconLibrary: TOUHOU_EIYASHOU_ICON_LIBRARY,
      radius: "default",
    })
    expect(getTouhouThemeOption(TOUHOU_FUUJINROKU_THEME_NAME)).toEqual({
      className: TOUHOU_FUUJINROKU_THEME_CLASS,
      iconLibrary: TOUHOU_FUUJINROKU_ICON_LIBRARY,
      radius: "none",
    })
    expect(TOUHOU_EIYASHOU_ICON_LIBRARY).toBe("tabler")
    expect(TOUHOU_FUUJINROKU_ICON_LIBRARY).toBe("lucide")
  })

  it("uses the documented eiyashou oklch tokens, radius, and class name", () => {
    expect(eiyashou).toBeDefined()
    expect(TOUHOU_EIYASHOU_THEME_CLASS).toBe("theme-touhou-eiyashou")
    expect(eiyashou?.cssVars.light.background).toBe(
      "oklch(0.916 0.042 285.541)"
    )
    expect(eiyashou?.cssVars.light.foreground).toBe(
      "oklch(0.195 0.062 278.971)"
    )
    expect(eiyashou?.cssVars.light.primary).toBe("oklch(0.195 0.062 278.971)")
    expect(eiyashou?.cssVars.light.accent).toBe("oklch(0.884 0.034 196.557)")
    expect(eiyashou?.cssVars.light.radius).toBe("0.25rem")
    expect(eiyashou?.cssVars.dark.background).toBe("oklch(0.000 0.000 0.000)")
    expect(eiyashou?.cssVars.dark.foreground).toBe("oklch(0.916 0.042 285.541)")
    expect(eiyashou?.cssVars.dark.primary).toBe("oklch(0.916 0.042 285.541)")
    expect(eiyashou?.cssVars.dark.accent).toBe("oklch(0.239 0.072 327.530)")
    expect(eiyashou?.cssVars.dark.border).toBe(
      "oklch(0.916 0.042 285.541 / 40%)"
    )
    expect(eiyashou?.cssVars.dark.input).toBe(
      "oklch(0.916 0.042 285.541 / 48%)"
    )
    expect(eiyashou?.cssVars.dark.ring).toBe("oklch(0.783 0.095 241.877)")
  })

  it("ships eiyashou CSS with the same tokens and font stack", () => {
    const css = readFileSync(eiyashouCssPath, "utf8")

    expect(css).toContain(".theme-touhou-eiyashou")
    expect(css).toContain(".dark .theme-touhou-eiyashou")
    expect(css).toContain(
      '--font-sans: "BIZ UDPGothic", "Noto Sans SC", "Noto Sans JP", ui-sans-serif'
    )
    expect(css).toContain(
      '--font-heading: "Zen Antique", "Noto Serif SC", "Noto Serif JP", serif'
    )
    expect(css).toContain(
      '--font-mono: "IBM Plex Mono", "BIZ UDPGothic", ui-monospace, monospace'
    )
    expect(css).toContain("--radius: 0.25rem")
    expect(css).toContain("--background: oklch(0.916 0.042 285.541)")
    expect(css).toContain("--background: oklch(0.000 0.000 0.000)")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=BIZ+UDPGothic")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=Zen+Antique")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=Noto+Serif+SC")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=Noto+Serif+JP")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=Noto+Sans+SC")
    expect(TOUHOU_EIYASHOU_FONT_STYLESHEET).toContain("family=IBM+Plex+Mono")
  })

  it("uses the documented fuujinroku oklch tokens, gold ground, and zero radius", () => {
    expect(fuujinroku).toBeDefined()
    expect(TOUHOU_FUUJINROKU_THEME_CLASS).toBe("theme-touhou-fuujinroku")
    expect(fuujinroku?.cssVars.light.background).toBe(
      "oklch(0.882 0.112 79.833)"
    )
    expect(fuujinroku?.cssVars.light.foreground).toBe(
      "oklch(0.000 0.000 0.000)"
    )
    expect(fuujinroku?.cssVars.light.primary).toBe("oklch(0.447 0.099 45.440)")
    expect(fuujinroku?.cssVars.light.card).toBe("oklch(0.996 0.020 106.750)")
    expect(fuujinroku?.cssVars.light.accent).toBe("oklch(0.983 0.029 145.354)")
    expect(fuujinroku?.cssVars.light.radius).toBe("0")
    expect(fuujinroku?.cssVars.dark.background).toBe("oklch(0.000 0.000 0.000)")
    expect(fuujinroku?.cssVars.dark.foreground).toBe(
      "oklch(0.882 0.112 79.833)"
    )
    expect(fuujinroku?.cssVars.dark.primary).toBe("oklch(0.882 0.112 79.833)")
    expect(fuujinroku?.cssVars.dark.accent).toBe("oklch(0.613 0.123 90.763)")
    expect(fuujinroku?.cssVars.dark.border).toBe("oklch(0.647 0.060 18.825)")
    expect(fuujinroku?.cssVars.dark.ring).toBe("oklch(0.827 0.169 90.459)")
  })

  it("ships fuujinroku CSS with the same tokens and mincho heading stack", () => {
    const css = readFileSync(fuujinrokuCssPath, "utf8")

    expect(css).toContain(".theme-touhou-fuujinroku")
    expect(css).toContain(".dark .theme-touhou-fuujinroku")
    expect(css).toContain(
      '--font-sans: "BIZ UDPGothic", "Noto Sans SC", "Noto Sans JP", ui-sans-serif'
    )
    expect(css).toContain(
      '--font-heading: "BIZ UDPMincho", "Noto Serif SC", "Noto Serif JP", serif'
    )
    expect(css).toContain(
      '--font-mono: "IBM Plex Mono", "BIZ UDPGothic", ui-monospace, monospace'
    )
    expect(css).toContain("--radius: 0")
    expect(css).toContain("--background: oklch(0.882 0.112 79.833)")
    expect(css).toContain("--background: oklch(0.000 0.000 0.000)")
    expect(TOUHOU_FUUJINROKU_FONT_STYLESHEET).toContain("family=BIZ+UDPGothic")
    expect(TOUHOU_FUUJINROKU_FONT_STYLESHEET).toContain("family=BIZ+UDPMincho")
    expect(TOUHOU_FUUJINROKU_FONT_STYLESHEET).toContain("family=Noto+Serif+SC")
    expect(TOUHOU_FUUJINROKU_FONT_STYLESHEET).toContain("family=Noto+Serif+JP")
    expect(TOUHOU_FUUJINROKU_FONT_STYLESHEET).toContain("family=IBM+Plex+Mono")
  })
})

describe("touhou patchouli theme", () => {
  const theme = TOUHOU_THEMES.find(
    (item) => item.name === TOUHOU_PATCHOULI_THEME_NAME
  )

  it("registers the theme as an extra without changing official themes or defaults", () => {
    expect(DEFAULT_CONFIG.style).toBe("nova")
    expect(DEFAULT_CONFIG.theme).toBe("neutral")
    expect(DEFAULT_CONFIG.iconLibrary).toBe("lucide")
    expect(theme).toBeDefined()
    expect(
      THEMES.some((item) => item.name === TOUHOU_PATCHOULI_THEME_NAME)
    ).toBe(true)
    expect(
      OFFICIAL_THEMES.some((item) => item.name === TOUHOU_PATCHOULI_THEME_NAME)
    ).toBe(false)
    expect(
      BASE_COLORS.some((item) => item.name === TOUHOU_PATCHOULI_THEME_NAME)
    ).toBe(false)
    expect(
      getThemesForBaseColor("neutral").some(
        (item) => item.name === TOUHOU_PATCHOULI_THEME_NAME
      )
    ).toBe(true)
    expect(getTheme(TOUHOU_PATCHOULI_THEME_NAME)?.title).toBe("帕秋莉书库")
    expect(getTheme(TOUHOU_KOUMAKYOU_THEME_NAME)?.title).toBe("紅魔郷")
    expect(getTheme(TOUHOU_EIYASHOU_THEME_NAME)?.title).toBe("永夜抄")
    expect(getTheme(TOUHOU_FUUJINROKU_THEME_NAME)?.title).toBe("風神録")
  })

  it("keeps documented preview options for class, icon library, and radius", () => {
    expect(getTouhouThemeOption(TOUHOU_PATCHOULI_THEME_NAME)).toEqual({
      className: TOUHOU_PATCHOULI_THEME_CLASS,
      iconLibrary: TOUHOU_PATCHOULI_ICON_LIBRARY,
      radius: "default",
    })
    expect(TOUHOU_PATCHOULI_THEME_CLASS).toBe("theme-touhou-patchouli")
    expect(TOUHOU_PATCHOULI_ICON_LIBRARY).toBe("lucide")
  })

  it("uses the documented oklch tokens, radius, and class name", () => {
    expect(theme).toBeDefined()
    expect(theme?.cssVars.light.background).toBe("oklch(0.915 0.028 67.470)")
    expect(theme?.cssVars.light.foreground).toBe("oklch(0.418 0.163 280.984)")
    expect(theme?.cssVars.light.primary).toBe("oklch(0.418 0.163 280.984)")
    expect(theme?.cssVars.light.accent).toBe("oklch(0.913 0.121 91.980)")
    expect(theme?.cssVars.light.radius).toBe("0.25rem")
    expect(theme?.cssVars.dark.background).toBe("oklch(0.000 0.000 0.000)")
    expect(theme?.cssVars.dark.foreground).toBe("oklch(0.911 0.022 285.962)")
    expect(theme?.cssVars.dark.primary).toBe("oklch(0.652 0.164 280.867)")
    expect(theme?.cssVars.dark.accent).toBe("oklch(0.913 0.121 91.980)")
    expect(theme?.cssVars.dark.border).toBe("oklch(0.911 0.022 285.962 / 48%)")
    expect(theme?.cssVars.dark.input).toBe("oklch(0.911 0.022 285.962 / 48%)")
    expect(theme?.cssVars.dark.ring).toBe("oklch(0.913 0.121 91.980)")
  })

  it("ships a CSS class with the same tokens and font stack", () => {
    const css = readFileSync(patchouliCssPath, "utf8")

    expect(css).toContain(".theme-touhou-patchouli")
    expect(css).toContain(".dark .theme-touhou-patchouli")
    expect(css).not.toContain(".theme-touhou-koumakyou")
    expect(css).toContain(
      '--font-sans: "BIZ UDPGothic", "Noto Sans SC", "Noto Sans JP", ui-sans-serif'
    )
    expect(css).toContain(
      '--font-heading: "BIZ UDPMincho", "Noto Serif SC", "Noto Serif JP", ui-serif'
    )
    expect(css).toContain(
      '--font-mono: "IBM Plex Mono", "BIZ UDPGothic", ui-monospace, monospace'
    )
    expect(css).toContain("--radius: 0.25rem")
    expect(css).toContain("--background: oklch(0.915 0.028 67.470)")
    expect(css).toContain("--background: oklch(0.000 0.000 0.000)")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=BIZ+UDPGothic")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=BIZ+UDPMincho")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=Noto+Serif+SC")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=Noto+Serif+JP")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=Noto+Sans+SC")
    expect(TOUHOU_PATCHOULI_FONT_STYLESHEET).toContain("family=IBM+Plex+Mono")
  })
})
