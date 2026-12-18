export const base = process.env.SITE_URL || "https://vicaric.work",
  live =
    process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
    process.env.INDEX_SITE === "true",
  email = process.env.PUBLIC_EMAIL,
  phone = process.env.PUBLIC_PHONE,
  social = {};
export const images = {
  atrium: "Two colleagues walking through a sunlit office atrium",
  discussion: "A professional listening to a colleague across a table",
};
export const nav = {
  About: "/about",
  Services: "/services",
  Insights: "/insights",
  Contact: "/contact",
};
