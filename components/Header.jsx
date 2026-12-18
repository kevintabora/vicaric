"use client";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
export default function Header({ nav, services }) {
  const path = usePathname(),
    [open, set] = useState(false),
    toggle = useRef(),
    drop = useRef();
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.add("entering");
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    document
      .querySelectorAll(
        ".reality .photo, .panels, .steps .row, .profile, .closing section, .article > div",
      )
      .forEach((el) => {
        if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
      });
    return () => observer.disconnect();
  }, [path]);
  function close() {
    set(false);
    drop.current.open = false;
  }
  return (
    <header
      onClick={(e) => {
        if (e.target.closest("a")) close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (drop.current.open) {
            drop.current.open = false;
            drop.current.firstChild.focus();
          } else {
            close();
            toggle.current.focus();
          }
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link href="/" className="logo">
          Vicaric
        </Link>
        <button
          ref={toggle}
          className="mobile"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "shown" : ""}>
          {Object.entries(nav).map(([name, url]) =>
            name === "Services" ? (
              <details key={url} ref={drop}>
                <summary className={path.startsWith(url) ? "active" : ""}>
                  Services <ChevronDown size={15} />
                </summary>
                <div>
                  <Link href={url}>All services</Link>
                  {services.map(([n, u]) => (
                    <Link
                      key={u}
                      href={u}
                      aria-current={path === u ? "page" : undefined}
                    >
                      {n}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={url}
                aria-current={path === url ? "page" : undefined}
                href={url}
              >
                {name}
              </Link>
            ),
          )}
        </nav>
        <Link className="btn" href="/contact#inquiry">
          Let’s talk <ArrowUpRight size={18} />
        </Link>
      </div>
    </header>
  );
}

import Link from "next/link";
