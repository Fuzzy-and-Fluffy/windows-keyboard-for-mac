import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

// Load the installer with inert stand-ins for the macOS scripting objects, then
// drive both hidutil checks with sample output. hidutil itself is never run.
const source = fs.readFileSync(new URL("../installer/windows-keyboard-for-mac.js", import.meta.url), "utf8");
const installer = vm.createContext({
  ObjC: { import() {} },
  Application: { currentApplication: () => ({}) }
});
vm.runInContext(source, installer);

let output = "";
let status = 0;
installer.runTask = (executable) =>
  executable === "/usr/bin/hidutil"
    ? { status, stdout: output, stderr: "" }
    : { status: 1, stdout: "", stderr: "" };
installer.fileExists = (filePath) => filePath === "cli";
installer.listCandidateKeyboards = () => [];

const header = "RegistryID  Key                   Value\n";
const nullRow = (id) => `${id}   UserKeyMapping   (null)\n`;
const mapping = `(
        {
        HIDKeyboardModifierMappingDst = 30064771113;
        HIDKeyboardModifierMappingSrc = 30064771129;
    }
)`;
const allNull = header + nullRow("100000a01") + nullRow("100000a02");

const unmapped = {
  "single (null)": "(null)\n",
  "null": "null\n",
  "empty array literal": "[]\n",
  "empty output": "",
  "table with every value (null)": allNull,
  "table with carriage returns": allNull.replaceAll("\n", "\r")
};
const refused = {
  "single mapping": mapping,
  "table with one mapped row": header + nullRow("100000a01") +
    `100000a02   UserKeyMapping   ${mapping}\n` + nullRow("100000a03"),
  "table with a cleared, empty array row": header + "100000a01   UserKeyMapping   (\n)\n",
  "table header without rows": header,
  "table cut inside a row": header + nullRow("100000a01") + "100000a02   UserKeyM",
  "rows without a header": nullRow("100000a01"),
  "another property": header + "100000a01   OtherKey   (null)\n",
  "unrecognised text": "hidutil: unexpected output"
};

function check(text) {
  output = text;
  let preflightRefuses = false;
  try {
    installer.verifyNoSystemLayerConflicts([], false);
  } catch (error) {
    assert.match(error.message, /hidutil UserKeyMapping is active/);
    preflightRefuses = true;
  }
  const report = installer.doctor({ cli: "cli", config: "config" });
  return [preflightRefuses, report.issues.includes("hidutil UserKeyMapping is active.")];
}

for (const [name, text] of Object.entries(unmapped)) {
  assert.deepEqual(check(text), [false, false], `${name}: must be accepted`);
}
for (const [name, text] of Object.entries(refused)) {
  assert.deepEqual(check(text), [true, true], `${name}: must be refused`);
}
console.log(`hidutil output checks passed: ${Object.keys(unmapped).length} accepted, ${Object.keys(refused).length} refused.`);
