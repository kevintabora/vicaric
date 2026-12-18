import { pages } from "../content/routes";
import { base } from "../config/site";
export default function sitemap() {
  return Object.keys(pages).map((path) => ({ url: base + path }));
}
