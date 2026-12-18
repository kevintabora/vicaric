import d from "./site.json";
import { base } from "../config/site";
export const pages = {
  "/": d.home,
  ...Object.fromEntries(
    ["about", "contact", "services", "insights", "privacy", "terms"].map(
      (k) => ["/" + k, d[k]],
    ),
  ),
  ...Object.fromEntries([...d.articles, ...d.practices].map((p) => [p.url, p])),
};
const titles = {
  "/": "Vicaric | Business Transition & Execution Consulting",
  "/about": "About Vicaric | Leadership & Business Expertise",
  "/contact": "Contact Vicaric | Start a Conversation",
  "/services": "Our Services | Vicaric",
  "/insights": "Insights | Vicaric",
  "/services/next-well":
    "Next Well | Workforce Transition & Outplacement | Vicaric",
  "/services/pitch-bridge":
    "Pitch Bridge | Commercial & Operational Execution | Vicaric",
};
export function meta(path) {
  let p = pages[path];
  if (!p) return { title: "Page not found | Vicaric" };
  let title = titles[path] || p.title + " | Vicaric",
    description =
      path === "/"
        ? "Vicaric provides workforce transition, outplacement, commercial execution, and operational support for organizations navigating business change in the Philippines and beyond."
        : (p.text || p.body)[0],
    url = base + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: path.startsWith("/insights/") ? "article" : "website",
      images: ["/images/atrium.webp"],
    },
  };
}
