import { base, live } from "../config/site";
export default function robots() {
  return {
    rules: live
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
