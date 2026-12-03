/**
 * Prefer any image dropped into src/assets/images/.
 * Fallback to the public hero artwork.
 */
const assetModules = import.meta.glob("../assets/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}", {
  eager: true,
  import: "default",
});

const assetEntries = Object.entries(assetModules);
const preferred = assetEntries.find(([path]) =>
  /hero/i.test(path.split("/").pop() || "")
);

export const HERO_ART_SRC =
  (preferred && preferred[1]) ||
  (assetEntries[0] && assetEntries[0][1]) ||
  `${import.meta.env.BASE_URL}images/hero-light.png`;

export const HERO_ART_FROM_ASSETS = assetEntries.length > 0;
