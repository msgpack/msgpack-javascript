import assert from "assert";
import { encode, decode } from "../src/index.ts";

describe("leading U+FEFF", () => {
  // strings longer than 200 bytes are decoded by `TextDecoder`, shorter ones by `utf8DecodeJs()`
  for (const length of [10, 300]) {
    it(`keeps it in a string of ${length} characters`, () => {
      const string = "\uFEFF" + "a".repeat(length);
      assert.strictEqual(decode(encode(string)), string);
    });

    it(`keeps it in a map key of ${length} characters`, () => {
      const key = "\uFEFF" + "a".repeat(length);
      assert.deepStrictEqual(Object.keys(decode(encode({ [key]: 1 })) as object), [key]);
    });
  }
});
