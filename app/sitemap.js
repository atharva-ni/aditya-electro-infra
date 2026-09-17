import { navLinks } from "@/lib/data";

// TODO: change to the real domain before launch.
const SITE = "https://www.adityaelectroinfra.com";

export default function sitemap() {
  const now = new Date();
  return navLinks.map((l) => ({
    url: `${SITE}${l.href === "/" ? "" : l.href}`,
    lastModified: now,
    changeFrequency: l.href === "/" ? "weekly" : "monthly",
    priority: l.href === "/" ? 1 : 0.8,
  }));
}
