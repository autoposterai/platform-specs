import { test } from "node:test";
import assert from "node:assert/strict";
import specs, { platforms } from "./index.js";

test("every platform has a caption limit and sane media numbers", () => {
  assert.equal(platforms, specs.platforms);
  assert.ok(Object.keys(platforms).length >= 14);
  for (const [name, p] of Object.entries(platforms)) {
    assert.ok(p.captionMaxLength > 0, `${name} caption`);
    for (const kind of ["image", "gif", "video", "reel", "story", "short"]) {
      const m = p[kind];
      if (!m) continue;
      if (m.maxSize !== undefined) assert.ok(m.maxSize > 0, `${name}.${kind}.maxSize`);
      if (m.minDuration && m.maxDuration) assert.ok(m.minDuration < m.maxDuration, `${name}.${kind} duration`);
      for (const r of m.aspectRatio ?? []) assert.match(r, /^\d+(\.\d+)?:\d+$/, `${name}.${kind} ratio`);
    }
  }
});
