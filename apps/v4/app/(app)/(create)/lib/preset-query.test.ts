import { describe, expect, it } from "vitest"

import { resolvePresetOverrides } from "./preset-query"

describe("resolvePresetOverrides", () => {
  it("prefers explicit fontHeading and chartColor query params", () => {
    const overrides = resolvePresetOverrides(
      new URLSearchParams("fontHeading=playfair-display&chartColor=emerald"),
      {
        theme: "neutral",
        chartColor: "blue",
        fontHeading: "inherit",
      }
    )

    expect(overrides).toEqual({
      fontHeading: "playfair-display",
      chartColor: "emerald",
      theme: "neutral",
    })
  })

  it("falls back to decoded preset values when no overrides are present", () => {
    const overrides = resolvePresetOverrides(new URLSearchParams(), {
      theme: "neutral",
      chartColor: "blue",
      fontHeading: "inherit",
    })

    expect(overrides).toEqual({
      fontHeading: "inherit",
      chartColor: "blue",
      theme: "neutral",
    })
  })

  it("prefers a touhou theme query param over the decoded official theme", () => {
    const overrides = resolvePresetOverrides(
      new URLSearchParams("theme=touhou-koumakyou"),
      {
        theme: "neutral",
        chartColor: "neutral",
        fontHeading: "inherit",
      }
    )

    expect(overrides.theme).toBe("touhou-koumakyou")
  })

  it("ignores official theme query params and keeps the decoded preset theme", () => {
    const overrides = resolvePresetOverrides(
      new URLSearchParams("theme=blue"),
      {
        theme: "neutral",
        chartColor: "blue",
        fontHeading: "inherit",
      }
    )

    expect(overrides.theme).toBe("neutral")
  })

  it("prefers a nuqs-parsed touhou theme over a stale search param theme", () => {
    const overrides = resolvePresetOverrides(
      new URLSearchParams("theme=touhou-koumakyou"),
      {
        theme: "neutral",
        chartColor: "neutral",
        fontHeading: "inherit",
      },
      "touhou-patchouli"
    )

    expect(overrides.theme).toBe("touhou-patchouli")
  })

  it("does not keep a stale touhou search param when nuqs has an official theme", () => {
    const overrides = resolvePresetOverrides(
      new URLSearchParams("theme=touhou-koumakyou"),
      {
        theme: "neutral",
        chartColor: "neutral",
        fontHeading: "inherit",
      },
      "neutral"
    )

    expect(overrides.theme).toBe("neutral")
  })
})
