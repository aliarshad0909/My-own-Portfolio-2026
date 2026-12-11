import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { STUDIO_AREAS, STUDIO_OVERVIEW, getStudioArea } from "@/lib/contact-studio";
import { isKnownRoute } from "@/lib/seo/routes";

const root = process.cwd();
const modelPath = path.join(root, "public", "models", "contact-studio.glb");

/** Node names declared in the GLB's JSON chunk. */
function glbNodeNames(file: string): Set<string> {
  const buf = readFileSync(file);
  assert.equal(buf.toString("utf8", 0, 4), "glTF", "not a binary glTF file");
  let offset = 12;
  while (offset < buf.length) {
    const length = buf.readUInt32LE(offset);
    const type = buf.readUInt32LE(offset + 4);
    if (type === 0x4e4f534a) {
      const json = JSON.parse(buf.toString("utf8", offset + 8, offset + 8 + length));
      return new Set((json.nodes ?? []).map((n: { name?: string }) => n.name ?? ""));
    }
    offset += 8 + length;
  }
  throw new Error("no JSON chunk in GLB");
}

describe("contact studio scene", () => {
  it("ships the model and the static fallback render", () => {
    assert.ok(existsSync(modelPath), "public/models/contact-studio.glb is missing");
    assert.ok(
      existsSync(path.join(root, "public", "images", "contact-studio", "studio-overview.webp")),
      "the static fallback render is missing",
    );
  });

  it("names only groups that exist in the GLB", () => {
    const names = glbNodeNames(modelPath);
    for (const area of STUDIO_AREAS) {
      assert.ok(names.has(area.node), `GLB has no node named "${area.node}"`);
      if (area.focusNode) {
        assert.ok(names.has(area.focusNode), `GLB has no node named "${area.focusNode}"`);
      }
    }
  });

  it("links every area to a route the site actually serves", () => {
    for (const area of STUDIO_AREAS) {
      assert.ok(isKnownRoute(area.href), `${area.node} points at unknown route ${area.href}`);
    }
  });

  it("gives every area a label, a line of copy and a link label", () => {
    for (const area of STUDIO_AREAS) {
      assert.ok(area.label.length > 2, `${area.node} has no label`);
      assert.ok(area.blurb.length > 20, `${area.node} has no description`);
      assert.ok(area.linkLabel.length > 2, `${area.node} has no link label`);
    }
  });

  it("has unique nodes, labels and lookups", () => {
    const nodes = STUDIO_AREAS.map((a) => a.node);
    const labels = STUDIO_AREAS.map((a) => a.label);
    assert.equal(new Set(nodes).size, nodes.length, "duplicate GLB node");
    assert.equal(new Set(labels).size, labels.length, "duplicate label");
    for (const node of nodes) assert.equal(getStudioArea(node)?.node, node);
    assert.equal(getStudioArea("no_such_group"), undefined);
  });

  it("opens on the manifest's recommended entrance camera", () => {
    assert.deepEqual([...STUDIO_OVERVIEW.position], [-1.6, 1.6, 1.0]);
    assert.deepEqual([...STUDIO_OVERVIEW.target], [2.4, 1.15, -7.5]);
    assert.equal(STUDIO_OVERVIEW.horizontalFovDeg, 74);
  });
});
