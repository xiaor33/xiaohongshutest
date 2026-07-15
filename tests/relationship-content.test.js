import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { relationshipValidationNotes } from "../content/relationship-validation-notes.js";

describe("relationship validation content", () => {
  it("defines twelve five-question binary-choice notes across three equal groups", () => {
    expect(relationshipValidationNotes).toHaveLength(12);
    expect(
      Object.fromEntries(
        ["继续/离开", "修复/止损", "爱/不甘心"].map((group) => [
          group,
          relationshipValidationNotes.filter((note) => note.group === group)
            .length,
        ]),
      ),
    ).toEqual({
      "继续/离开": 4,
      "修复/止损": 4,
      "爱/不甘心": 4,
    });

    for (const note of relationshipValidationNotes) {
      expect(note.title).toMatch(/^5道题，看.+(还是|，还是).+/);
      expect(note.questions).toHaveLength(5);
      expect(note.questions.every((question) => question.options.length === 4)).toBe(
        true,
      );
    }
  });

  it("generates a complete publish package and five images for every note", async () => {
    for (const note of relationshipValidationNotes) {
      const prefix = `relationship-note-${note.id}`;
      for (const file of ["README.md", "title.txt", "content.txt"]) {
        await access(resolve("publish", prefix, file));
      }
      for (const suffix of ["q1", "q2", "q3", "q4-q5", "response"]) {
        await access(
          resolve(
            "public",
            "assets",
            "relationship-validation",
            `${prefix}-${suffix}.png`,
          ),
        );
      }
      const title = await readFile(resolve("publish", prefix, "title.txt"), "utf8");
      expect(title.trim()).toBe(note.title);
    }
  });
});
