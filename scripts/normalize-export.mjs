import { readdir, rename } from "node:fs/promises";
import { join } from "node:path";

// Next's Windows exporter can emit prefetch payloads in nested directories.
// The browser requests these payloads using dot-separated filenames.
async function normalize(directory, output = directory, prefix = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next") continue;
      const segment = prefix || entry.name.startsWith("__next.");
      await normalize(path, segment ? output : path, segment ? prefix + entry.name + "." : "");
    } else if (prefix && entry.isFile() && entry.name.endsWith(".txt")) {
      await rename(path, join(output, prefix + entry.name));
    }
  }
}

await normalize("out");
