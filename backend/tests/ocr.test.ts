import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

describe("OCR language models", () => {
  it("tesseract is available with eng, hin, tam", async () => {
    const { stdout } = await execFileAsync("tesseract", ["--list-langs"], { timeout: 10000 });
    const langs = stdout.split("\n").map((s) => s.trim()).filter(Boolean);
    expect(langs).toContain("eng");
    expect(langs).toContain("hin");
    expect(langs).toContain("tam");
  });

  it("tesseract runs English OCR on a generated image", async () => {
    // Create a simple text image using ImageMagick if available; otherwise skip gracefully
    try {
      await execFileAsync("convert", ["-size", "400x100", "xc:white", "-pointsize", "24", "-fill", "black", "-gravity", "center", "-annotate", "+0+0", "CareTrail test", "/tmp/ocr_test.png"], { timeout: 20000 });
      const { stdout } = await execFileAsync("tesseract", ["/tmp/ocr_test.png", "stdout", "-l", "eng"], { timeout: 60000 });
      expect(stdout.length).toBeGreaterThan(0);
    } catch (e: any) {
      if (e?.message?.includes("ENOENT") || e?.code === "ENOENT") {
        console.log("ImageMagick not installed; skipping image OCR render test.");
      } else {
        throw e;
      }
    }
  });
});
