const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const base = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(base, "hold-center.js"), "utf8");
const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
const key = "co-ui-companion:hold-center:v1";

function fixture(persisted = null) {
  const stored = new Map(persisted ? [[key, JSON.stringify(persisted)]] : []);
  const nodes = new Map();
  const element = () => ({
    textContent: "", value: "", children: [], checked: false, handlers: {},
    replaceChildren() { this.children = []; },
    append(...items) { this.children.push(...items); },
    addEventListener(name, callback) { this.handlers[name] = callback; },
  });
  const ids = ["hold-scenario", "hold-task-list", "hold-progress-list",
    "hold-storage-status", "hold-progress-count", "hold-stage-title",
    "hold-stage-summary", "hold-stage-caution", "hold-reset"];
  ids.forEach(id => nodes.set(id, element()));
  const options = html.match(/<select id="hold-scenario">([\s\S]*?)<\/select>/)[1];
  nodes.get("hold-scenario").value = options.match(/<option value="([^"]+)"/)[1];
  const window = { addEventListener() {}, confirm: () => true };
  vm.runInNewContext(source, {
    document: { getElementById: id => nodes.get(id), createElement: element },
    localStorage: {
      getItem: k => stored.get(k) ?? null,
      setItem: (k, v) => stored.set(k, v),
    },
    navigator: {}, window,
  });
  return { nodes, stored, node: id => nodes.get(id) };
}

test("no-notice pending hold is the default and clearly separates investigation from appeal", () => {
  assert.match(html, /<option value="pending-no-notice">/);
  const f = fixture();
  assert.equal(f.node("hold-scenario").value, "pending-no-notice");
  assert.match(f.node("hold-stage-title").textContent, /pending/i);
  assert.match(f.node("hold-stage-caution").textContent, /only CDLE|CDLE decides/i);
  const text = f.node("hold-task-list").children.map(x => x.textContent).join(" ");
  assert.match(text, /Issues and Determinations/i);
  assert.match(text, /no appealable determination|appealable determination/i);
  assert.match(text, /weekly payment requests/i);
});

test("existing scenario selection and checklist progress are preserved", () => {
  const f = fixture({selected: "multiple-issues", "multiple-issues": [0, 2]});
  assert.equal(f.node("hold-scenario").value, "multiple-issues");
  assert.equal(f.node("hold-progress-count").textContent, "2 of 8 complete");
});

test("new scenario checklist saves, reloads and resets independently", async () => {
  const f = fixture({selected:"pending-no-notice", "multiple-issues":[1]});
  const first = f.node("hold-progress-list").children[0].children[0];
  first.checked = true;
  await first.handlers.change();
  let saved = JSON.parse(f.stored.get(key));
  assert.deepEqual(saved["pending-no-notice"], [0]);
  assert.deepEqual(saved["multiple-issues"], [1]);
  const copy = fixture(saved);
  assert.equal(copy.node("hold-progress-list").children[0].children[0].checked, true);
  await copy.node("hold-reset").handlers.click();
  saved = JSON.parse(copy.stored.get(key));
  assert.deepEqual(saved["pending-no-notice"], []);
  assert.deepEqual(saved["multiple-issues"], [1]);
});

test("switching to a determination preserves appeal guidance and persists selection", async () => {
  const f = fixture();
  f.node("hold-scenario").value = "determination";
  await f.node("hold-scenario").handlers.change();
  assert.match(f.node("hold-stage-title").textContent, /appeal deadline/i);
  assert.equal(JSON.parse(f.stored.get(key)).selected, "determination");
});

test("an array saved instead of a workspace is repaired when the next task is checked", async () => {
  const f = fixture([]);
  const first = f.node("hold-progress-list").children[0].children[0];
  first.checked = true;
  await first.handlers.change();
  const saved = JSON.parse(f.stored.get(key));
  assert.equal(Array.isArray(saved), false);
  assert.deepEqual(saved["pending-no-notice"], [0]);
  const reloaded = fixture(saved);
  assert.equal(reloaded.node("hold-progress-list").children[0].children[0].checked, true);
});

test("invalid saved scenario names fall back to the default without losing valid progress", () => {
  const f = fixture({selected: "constructor", "pending-no-notice": [0]});
  assert.equal(f.node("hold-scenario").value, "pending-no-notice");
  assert.equal(f.node("hold-progress-list").children[0].children[0].checked, true);
});

test("duplicate and invalid stored task indices cannot inflate the progress count", () => {
  const f = fixture({selected: "multiple-issues", "multiple-issues": [0, 0, 2, -1, 99, "3"]});
  assert.equal(f.node("hold-progress-count").textContent, "2 of 8 complete");
  assert.equal(f.node("hold-progress-list").children[0].children[0].checked, true);
  assert.equal(f.node("hold-progress-list").children[2].children[0].checked, true);
});
