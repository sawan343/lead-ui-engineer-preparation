const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");

function loadTopics() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(path.join(root, "topics.js"), "utf8"), context);
  const original = JSON.parse(vm.runInContext("JSON.stringify(sections)", context));
  vm.runInContext(readFileSync(path.join(root, "initial-topics.js"), "utf8"), context);
  return {
    original,
    sections: JSON.parse(vm.runInContext("JSON.stringify(sections)", context)),
    groups: JSON.parse(vm.runInContext("JSON.stringify(originalTopicGroups)", context))
  };
}

test("existing topic IDs retain their text after adding the original list", () => {
  const { original, sections } = loadTopics();
  original.forEach(([title, topics], index) => {
    assert.equal(sections[index][0], title);
    assert.deepEqual(sections[index][1].slice(0, topics.length), topics);
  });
});

test("all original topics are present in their corresponding sections", () => {
  const { sections, groups } = loadTopics();
  assert.equal(sections.length, groups.length);
  groups.forEach((topics, index) => {
    const actual = new Set(sections[index][1].map(topic => topic.toLowerCase()));
    topics.forEach(topic => assert.ok(actual.has(topic.toLowerCase()), topic));
  });
  assert.ok(sections[16][1].includes("Dynamic programming"));
});
