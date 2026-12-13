import fs from "node:fs";
import path from "node:path";

export type FrameCategory = "ring" | "necklace";

export interface FrameSequenceInfo {
  category: FrameCategory;
  publicBasePath: string;
  count: number;
  files: string[];
  urls: string[];
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

const naturalCompare = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
}).compare;

/**
 * Auto-detects image frame filenames and frame count inside `public/frames/<category>`.
 */
export function detectFrameSequence(
  category: FrameCategory,
): FrameSequenceInfo {
  const publicBasePath = `/frames/${category}`;
  const folderPath = path.join(process.cwd(), "public", "frames", category);

  if (!fs.existsSync(folderPath)) {
    return {
      category,
      publicBasePath,
      count: 0,
      files: [],
      urls: [],
    };
  }

  const files = fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
    )
    .map((entry) => entry.name)
    .sort(naturalCompare);

  return {
    category,
    publicBasePath,
    count: files.length,
    files,
    urls: files.map((file) => `${publicBasePath}/${file}`),
  };
}

/**
 * Auto-detects all configured jewelry frame sequences under `public/frames`.
 */
export function detectAllFrameSequences(): Record<
  FrameCategory,
  FrameSequenceInfo
> {
  return {
    ring: detectFrameSequence("ring"),
    necklace: detectFrameSequence("necklace"),
  };
}
