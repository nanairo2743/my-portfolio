import { getEntry } from "astro:content";

export async function getAbout() {
  const about = await getEntry("about", "about");
  if (!about) {
    throw new Error("src/content/profile/about.md が見つかりません。");
  }
  return about;
}
