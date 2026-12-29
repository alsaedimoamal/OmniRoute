import { afterEach, describe, expect, it, vi } from "vitest";
import {
  isCommandPaletteShortcut,
  requestServerAction,
} from "@/shared/utils/dashboardShellActions";

const press = (key: string, code: string, ctrlKey = true) => ({
  key,
  code,
  ctrlKey,
  metaKey: false,
});

describe("isCommandPaletteShortcut", () => {
  it("matches Ctrl+K on Latin and Arabic layouts", () => {
    expect(isCommandPaletteShortcut(press("k", "KeyK"))).toBe(true);
    expect(isCommandPaletteShortcut(press("ن", "KeyK"))).toBe(true);
  });

  it("ignores other keys, other Latin letters on KeyK and a bare K", () => {
    expect(isCommandPaletteShortcut(press("j", "KeyJ"))).toBe(false);
    expect(isCommandPaletteShortcut(press("t", "KeyK"))).toBe(false);
    expect(isCommandPaletteShortcut(press("k", "KeyK", false))).toBe(false);
  });
});

describe("requestServerAction", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reports a refused request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    expect(await requestServerAction("/api/restart")).toBe(false);
  });

  it("treats success and a dropped connection as accepted", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    expect(await requestServerAction("/api/restart")).toBe(true);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch failed")));
    expect(await requestServerAction("/api/shutdown")).toBe(true);
  });
});
