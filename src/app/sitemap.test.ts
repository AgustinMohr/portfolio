import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { siteUrl } from "@/lib/site";

describe("sitemap", () => {
  it("lists the home and the privacy page with a modification date", () => {
    const entries = sitemap();

    expect(entries.map((entry) => entry.url)).toEqual([
      siteUrl,
      `${siteUrl}/privacidad`,
      `${siteUrl}/avisos-a-clientes`,
      `${siteUrl}/avisos-a-clientes/privacidad`,
      `${siteUrl}/avisos-a-clientes/condiciones`,
    ]);
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });
});
