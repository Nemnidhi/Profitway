// Photos live in public/images. A photo is found by its base name with any of these extensions, so
// the client's files can be dropped in as they come (biikash.jpg, about-cover.png ...). Missing ones
// show a plain placeholder; nothing breaks.
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "images");
const EXT = [".webp", ".jpg", ".jpeg", ".png"];

export function photo(name) {
  for (const ext of EXT) {
    if (fs.existsSync(path.join(DIR, name + ext))) return `/images/${name}${ext}`;
  }
  return null;
}
