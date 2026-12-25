import assert from "node:assert/strict";
import fs from "node:fs";

const profile = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const manipulators = profile.complex_modifications.rules.flatMap((rule) => rule.manipulators);

// Karabiner applies the first manipulator whose key, modifiers and app match.
function firstMatch(bundleIdentifier, modifiers) {
  return manipulators.find((m) =>
    m.from.key_code === "h" &&
    JSON.stringify(m.from.modifiers?.mandatory) === JSON.stringify(modifiers) &&
    m.conditions.every((c) => {
      if (!c.type.startsWith("frontmost_application_")) return true;
      const listed = c.bundle_identifiers.some((p) => new RegExp(p).test(bundleIdentifier));
      return c.type === "frontmost_application_if" ? listed : !listed;
    })
  );
}

const commandY = [{ key_code: "y", modifiers: ["left_command"] }];
const commandShiftH = [{ key_code: "h", modifiers: ["left_command", "left_shift"] }];
const browsers = {
  "com.apple.Safari": commandY,
  "com.brave.Browser": commandY,
  "com.google.Chrome": commandY,
  "com.google.Chrome.beta": commandY,
  "com.google.Chrome.dev": commandY,
  "com.google.Chrome.canary": commandY,
  "com.microsoft.edgemac": commandY,
  "com.operasoftware.Opera": commandShiftH,
  "org.mozilla.firefox": commandShiftH,
  "org.mozilla.firefoxdeveloperedition": commandShiftH
};

for (const [bundle, expected] of Object.entries(browsers)) {
  const m = firstMatch(bundle, ["command"]);
  assert.ok(m, `${bundle}: Ctrl+H needs a History rule`);
  assert.deepEqual(m.to, expected, bundle);
  assert.deepEqual(m.from.modifiers.optional, ["caps_lock"], bundle);
  assert.equal(m.conditions.filter((c) => c.type === "device_if").length, 1, bundle);
  assert.equal(firstMatch(bundle, ["command", "shift"]), undefined,
    `${bundle}: Ctrl+Shift+H stays unchanged`);
}

for (const bundle of [
  "com.apple.TextEdit", "com.microsoft.VSCode", "com.operasoftware.OperaGX",
  // Installed web apps have their own bundle identifiers and no History window.
  "com.google.Chrome.app.abcdefghijklmnopabcdefghijklmnop",
  "com.brave.Browser.app.abcdefghijklmnopabcdefghijklmnop",
  "com.microsoft.edgemac.app.abcdefghijklmnopabcdefghijklmnop"
]) {
  assert.equal(firstMatch(bundle, ["command"]), undefined, `${bundle}: not remapped`);
}
assert.deepEqual(firstMatch("com.apple.Terminal", ["command"]).to,
  [{ key_code: "h", modifiers: ["left_control"] }], "Terminal keeps raw Ctrl+H");
console.log("Browser History shortcut checks passed.");
