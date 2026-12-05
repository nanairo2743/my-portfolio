import { getCollection, type CollectionEntry } from "astro:content";

export const categoryLabels = {
  hackathon: "ハッカソン",
  conference: "学会",
  research: "研究",
  personal: "個人制作",
} satisfies Record<CollectionEntry<"works">["data"]["category"], string>;

export async function getPublishedWorks() {
  const works = await getCollection("works", ({ data }) => !data.draft);
  return works.sort((a, b) =>
    Number(b.data.featured) - Number(a.data.featured) ||
    b.data.date.getTime() - a.data.date.getTime() ||
    a.id.localeCompare(b.id)
  );
}
