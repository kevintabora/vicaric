import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/manrope/index.css";
import "./style.css";
import Header from "../components/Header";
import data from "../content/site.json";
import { base, live, nav, social } from "../config/site";
export const metadata = {
  metadataBase: new URL(base),
  robots: { index: live, follow: live },
};
export default function Layout({ children }) {
  const services = data.practices.map((x) => [x.name, x.url]);
  return (
    <html lang="en">
      <body>
        <Link className="skip" href="#main">
          Skip to content
        </Link>
        <Header nav={nav} services={services} />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Link href="/" className="logo">
                  Vicaric
                </Link>
                <p>{data.tagline}</p>
                <Link href="/contact">Let’s talk about your next move ↗</Link>
              </div>
              {Object.entries({
                Company: {
                  About: "/about",
                  "Leadership & Expertise": "/about#leadership",
                  Insights: "/insights",
                  Contact: "/contact",
                },
                "Our practices": Object.fromEntries(services),
                Information: {
                  "Privacy Notice": "/privacy",
                  "Website Terms": "/terms",
                  ...social,
                },
              }).map(([title, links]) => (
                <div key={title}>
                  <strong>{title}</strong>
                  {Object.entries(links).map(([n, u]) => (
                    <Link href={u} key={u}>
                      {n}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-4 border-t pt-6 text-sm">
              <span>
                © {new Date().getFullYear()} Vicaric. All rights reserved.
              </span>
              Philippines
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

import Link from "next/link";
