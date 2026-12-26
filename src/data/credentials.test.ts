import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { certifications } from "@/data/credentials";
import { siteConfig } from "@/data/site";

// Resolved from cwd for the same reason as in projects.test.ts.
const publicDir = join(process.cwd(), "public");

describe("downloadable documents", () => {
  it("points every certificate at a file that exists in /public", () => {
    for (const certification of certifications) {
      for (const proof of certification.proofs ?? []) {
        expect(
          existsSync(join(publicDir, proof.href)),
          `${certification.title}: public${proof.href} is missing`,
        ).toBe(true);
      }
    }
  });

  it("points the resume link at a file that exists in /public", () => {
    expect(existsSync(join(publicDir, siteConfig.resumeUrl))).toBe(true);
  });
});
