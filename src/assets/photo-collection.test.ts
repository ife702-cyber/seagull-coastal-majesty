import { test } from "node:test";
import assert from "node:assert/strict";
import { completePhotoCollection, nextPhotoIndex } from "./photo-collection";

const photos = (start: number, length: number) => Array.from({ length }, (_, i) => ({ src: `original-${start + i}`, width: 1920, height: 1280, alt: `Carnival photo ${start + i}` }));

test("all 10 earlier photos and 60 later photos remain individual slides", () => {
  const result = completePhotoCollection(photos(0, 10), photos(10, 60));
  assert.equal(result.length, 70);
  assert.deepEqual(result.map((photo) => photo.src), photos(0, 70).map((photo) => photo.src));
});

test("the growing collection has no 70-photo cap", () => {
  assert.equal(completePhotoCollection(photos(0, 70), photos(70, 61)).length, 131);
});

test("exact duplicate sources do not become duplicate slides", () => {
  assert.equal(completePhotoCollection(photos(0, 10), photos(9, 2)).length, 11);
});

test("navigation reaches every photo and wraps in both directions", () => {
  let current = 0;
  const visited = new Set([current]);
  for (let i = 0; i < 70; i++) { current = nextPhotoIndex(current, 1, 70); visited.add(current); }
  assert.equal(visited.size, 70);
  assert.equal(current, 0);
  assert.equal(nextPhotoIndex(0, -1, 70), 69);
});

test("a photo deck cycles the complete growing collection indefinitely", () => {
  const collection = completePhotoCollection(photos(0, 78), photos(78, 60));
  let front = 0;
  const visited = new Set<string>();
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < collection.length; i++) {
      visited.add(collection[front].src);
      front = nextPhotoIndex(front, 1, collection.length);
    }
    assert.equal(front, 0);
  }
  assert.equal(visited.size, 138);
});