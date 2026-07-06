import { expect, test } from "bun:test";
import { formatHeader } from "./index";

test("formatHeader emits name and count", () => {
  expect(formatHeader("ts-web", 3)).toBe("ts-web x3");
});
