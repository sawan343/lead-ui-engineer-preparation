const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");

test("Pages upload and deploy use the same attempt-specific artifact", () => {
  const workflow = readFileSync(path.join(__dirname, "..", ".github", "workflows", "pages.yml"), "utf8");
  const upload = workflow.match(/uses: actions\/upload-pages-artifact@\S+\n        with:\n(?:          .*\n)*?          name: (.+)/);
  const deploy = workflow.match(/uses: actions\/deploy-pages@\S+\n        with:\n          artifact_name: (.+)/);

  assert.ok(upload);
  assert.ok(deploy);
  assert.equal(upload[1], "github-pages-${{ github.run_attempt }}");
  assert.equal(deploy[1], upload[1]);
});
