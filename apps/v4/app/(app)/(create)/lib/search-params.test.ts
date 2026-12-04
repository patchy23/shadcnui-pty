import { decodePreset } from "shadcn/preset"
import { describe, expect, it } from "vitest"

import { DEFAULT_CONFIG } from "@/registry/config"

import { buildPresetUrlUpdate } from "./search-params"

describe("buildPresetUrlUpdate", () => {
  it("encodes design system params into preset and clears individual keys", () => {
    const update = buildPresetUrlUpdate({
      ...DEFAULT_CONFIG,
      preset: "b0",
      template: "next",
      item: "preview-02",
      size: 100,
      custom: false,
    })

    expect(update.preset).toBeTypeOf("string")
    expect(update.style).toBeNull()
    expect(update.theme).toBeNull()
    expect(update.baseColor).toBeNull()
  })

  it("preserves template when syncing preset from ?template=start", () => {
    const update = buildPresetUrlUpdate({
      ...DEFAULT_CONFIG,
      preset: "b0",
      template: "start",
      item: "preview-02",
      size: 100,
      custom: false,
    })

    expect(update.template).toBe("start")
    expect(update.preset).toBeTypeOf("string")
  })

  it("applies non-design-system updates from resolvedUpdates", () => {
    const update = buildPresetUrlUpdate(
      {
        ...DEFAULT_CONFIG,
        preset: "b0",
        template: "next",
        item: "preview-02",
        size: 100,
        custom: false,
      },
      { template: "vite" }
    )

    expect(update.template).toBe("vite")
  })

  it("keeps touhou themes in the theme query param and encodes an official preset theme", () => {
    const update = buildPresetUrlUpdate({
      ...DEFAULT_CONFIG,
      theme: "touhou-koumakyou",
      preset: "b0",
      template: "next",
      item: "preview-02",
      size: 100,
      custom: false,
    })

    expect(update.theme).toBe("touhou-koumakyou")
    expect(update.style).toBeNull()
    expect(update.preset).toBeTypeOf("string")

    const decoded = decodePreset(String(update.preset))
    expect(decoded?.theme).toBe(DEFAULT_CONFIG.baseColor)
  })

  it("clears the theme query param when returning to an official theme", () => {
    const update = buildPresetUrlUpdate({
      ...DEFAULT_CONFIG,
      theme: "blue",
      preset: "b0",
      template: "next",
      item: "preview-02",
      size: 100,
      custom: false,
    })

    expect(update.theme).toBeNull()
  })
})
