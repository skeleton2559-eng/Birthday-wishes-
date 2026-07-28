import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];
const VIDEO_EXTENSIONS = [".mp4", ".webm", ".mov"];

function listFiles(dirRelativeToPublic: string, extensions: string[]): string[] {
  const dir = path.join(process.cwd(), "public", dirRelativeToPublic);
  try {
    const entries = fs.readdirSync(dir);
    return entries
      .filter((file) => extensions.includes(path.extname(file).toLowerCase()))
      .filter((file) => !file.startsWith("."))
      .sort()
      .map((file) => `/${dirRelativeToPublic}/${file}`);
  } catch {
    // Directory doesn't exist yet — that's fine, just return nothing.
    return [];
  }
}

// Called at build/request time on the server. Drop files into
// /public/photos or /public/videos and they'll show up automatically —
// no code changes needed.
export function getPhotos(): string[] {
  return listFiles("photos", IMAGE_EXTENSIONS);
}

export function getVideos(): { src: string; name: string }[] {
  return listFiles("videos", VIDEO_EXTENSIONS).map((src) => ({
    src,
    name: path
      .basename(src)
      .replace(path.extname(src), "")
      .replace(/[-_]/g, " "),
  }));
}
