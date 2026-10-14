export type CarnivalPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

// Keep insertion order and discard only exact source duplicates, never cap the collection.
export function completePhotoCollection(earlier: readonly CarnivalPhoto[], additions: readonly CarnivalPhoto[]): CarnivalPhoto[] {
  const seen = new Set<string>();
  return [...earlier, ...additions].filter((photo) => {
    if (seen.has(photo.src)) return false;
    seen.add(photo.src);
    return true;
  });
}

export function nextPhotoIndex(current: number, direction: number, total: number) {
  return total > 0 ? ((current + direction) % total + total) % total : 0;
}