import cultural from "./original-cultural-dancers.jpg.asset.json";
import armsOut from "./original-arms-out.jpg.asset.json";
import leadershipGroup from "./original-leadership-group.jpg.asset.json";
import greeting from "./original-leadership-greeting.jpg.asset.json";
import dance from "./original-leadership-dance.jpg.asset.json";
import procession from "./original-crimson-procession.jpg.asset.json";
import formation from "./original-crimson-formation.jpg.asset.json";
import carnivalGroup from "./original-2023-carnival-group.jpg.asset.json";
import blueDancers from "./original-2023-blue-dancers.jpg.asset.json";
import butterflies from "./original-2023-butterfly-costumes.jpg.asset.json";
import { completePhotoCollection } from "./photo-collection";

// Each new upload adds a pointer and photo record here; no page code needs changing.
const records = import.meta.glob<{ asset: string; width: number; height: number; alt: string }>("./carnival-collection/*.photo.json", { eager: true, import: "default" });
const pointers = import.meta.glob<{ url: string }>("./carnival-collection/*.asset.json", { eager: true, import: "default" });

// Originals are uploaded byte-for-byte. Never substitute thumbnail derivatives.
export const carnivalOriginals = {
  cultural: { src: cultural.url, width: 1600, height: 1068, alt: "Seagull Band dancers in patterned red costumes and yellow feathered headdresses" },
  armsOut: { src: armsOut.url, width: 1600, height: 1068, alt: "Seagull Band performer in a large red feather costume with both arms stretched outward" },
  leadershipGroup: { src: leadershipGroup.url, width: 1600, height: 1068, alt: "Senator Florence Ita-Giwa with Seagull Band members in crimson carnival costumes" },
  greeting: { src: greeting.url, width: 1600, height: 1068, alt: "Seagull Band members greeting beside Senator Florence Ita-Giwa on the carnival route" },
  dance: { src: dance.url, width: 1600, height: 1068, alt: "Senator Florence Ita-Giwa dancing with Seagull Band members" },
  procession: { src: procession.url, width: 1600, height: 1068, alt: "Seagull Band performers in towering crimson feather costumes on the parade route" },
  formation: { src: formation.url, width: 1600, height: 1068, alt: "Seagull Band dancers in crimson feather regalia moving in formation" },
  carnivalGroup: { src: carnivalGroup.url, width: 1920, height: 1278, alt: "Seagull Band carnival group in red regalia at the 2023 Parade of the Bands" },
  blueDancers: { src: blueDancers.url, width: 1920, height: 1278, alt: "Seagull Band dancers in blue dresses and red feathered headdresses at Carnival Calabar 2023" },
  butterflies: { src: butterflies.url, width: 1920, height: 1277, alt: "Seagull Band performers with colourful butterfly wings at Carnival Calabar 2023" },
} as const;

const additions = Object.entries(records).sort(([a], [b]) => a.localeCompare(b)).map(([path, photo]) => {
  const pointer = pointers[path.substring(0, path.lastIndexOf("/") + 1) + photo.asset];
  if (!pointer) throw new Error(`Missing original photo asset: ${photo.asset}`);
  return { src: pointer.url, width: photo.width, height: photo.height, alt: photo.alt };
});

export const originalGalleryPhotos = completePhotoCollection(Object.values(carnivalOriginals), additions);