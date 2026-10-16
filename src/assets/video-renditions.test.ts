import { test } from "node:test";
import assert from "node:assert/strict";
import { getRenditions, pickAutoRendition } from "./video-renditions";
import film1 from "./biporal-feature-film-01.mp4.asset.json";
import parade from "./gallery-parade.mp4.asset.json";

test("full-HD films offer 1080p, 720p and 480p with the original as 1080p", () => {
  const r = getRenditions(film1.url);
  assert.deepEqual(r.map((x) => x.label), ["1080p", "720p", "480p"]);
  assert.equal(r[0].src, film1.url);
});

test("lower-resolution videos offer no fake quality options", () => {
  assert.equal(getRenditions(parade.url).length, 1);
});

test("auto picks original on fast connections and 480p on 3g", () => {
  const r = getRenditions(film1.url);
  assert.equal(pickAutoRendition(r, { effectiveType: "4g", downlink: 20 }).label, "1080p");
  assert.equal(pickAutoRendition(r, { effectiveType: "3g" }).label, "480p");
});
