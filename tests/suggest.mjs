import assert from "node:assert/strict";
import fs from "node:fs";

const profile = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const rules = profile.complex_modifications.rules.flatMap((rule) => rule.manipulators);
const shortcuts = rules.filter((m) =>
  m.from.key_code === "spacebar" && m.from.modifiers?.mandatory?.includes("command")
);

assert.equal(shortcuts.length, 1, "Only VS Code should override translated Ctrl+Space");
const [suggest] = shortcuts;
assert.deepEqual(suggest.from.modifiers, { mandatory: ["command"], optional: ["caps_lock"] });
assert.deepEqual(suggest.to, [{ key_code: "escape", modifiers: ["left_option"] }]);
assert.deepEqual(suggest.conditions.map((c) => c.type), ["device_if", "frontmost_application_if"]);
assert.deepEqual(suggest.conditions[1].bundle_identifiers, ["^com\\.microsoft\\.VSCode$"]);
const [pattern] = suggest.conditions[1].bundle_identifiers;
const matches = new RegExp(pattern);
assert.ok(matches.test("com.microsoft.VSCode"));
for (const bundle of [
  "com.microsoft.VSCodeInsiders", "com.vscodium", "com.todesktop.230313mzl4w4u92",
  "com.exafunction.windsurf", "com.apple.Terminal", "com.apple.finder"
]) {
  assert.ok(!matches.test(bundle), bundle);
}
console.log("VS Code Ctrl+Space checks passed (1 target, 6 exclusions).");
