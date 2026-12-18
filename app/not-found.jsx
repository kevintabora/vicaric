export const metadata = { title: "Page not found | Vicaric" };
export default function Missing() {
  return (
    <section className="wrap">
      <small>404</small>
      <h1>This page has moved on.</h1>
      <p>
        The page you are looking for may have been moved or is no longer
        available.
      </p>
      <Link className="btn" href="/">
        Return home
      </Link>{" "}
      <Link className="link" href="/services">
        Explore our services
      </Link>
    </section>
  );
}

import Link from "next/link";
