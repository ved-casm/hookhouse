/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";
import { CATEGORIES, BOARDS, HERO } from "@/lib/data";

const pub = (p: string) => path.join(__dirname, "..", "public", p);

describe("content files", () => {
  it("every video has its mp4 and poster", () => {
    for (const v of [...CATEGORIES.flatMap((c) => c.videos), ...HERO]) {
      expect(fs.existsSync(pub(`videos/${v.src}.mp4`))).toBe(true);
      expect(fs.existsSync(pub(`videos/${v.src}.jpg`))).toBe(true);
    }
  });
  it("every creative image exists", () => {
    for (const im of BOARDS.flatMap((b) => b.imgs)) expect(fs.existsSync(pub(`creatives/${im}.webp`))).toBe(true);
  });
  it("category ids are unique", () => {
    const ids = CATEGORIES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
