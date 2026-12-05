import { expect, test } from "vitest";

test("deliberately fails to prove CI goes red", () => {
  expect(1).toBe(2);
});
