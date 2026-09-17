"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full bg-paper">
      <div
        className={`border-b bg-paper transition-shadow duration-200 ${
          stuck ? "border-rule shadow-[0_1px_10px_rgba(13,21,32,0.06)]" : "border-rule"
        }`}
      >
        <nav
          className="mx-auto flex h-[72px] max-w-[1340px] items-center justify-between gap-8 px-5 lg:px-8"
          aria-label="Main"
        >
          <NavLink href="/" className="flex flex-none items-center gap-3">
            <span aria-hidden="true" className="h-8 w-[3px] bg-primary-600" />
            <span className="flex flex-col leading-tight">
              <span className="t-h5 text-[20px]">
                Aditya Electro Infra
              </span>
              <span className="caption mt-0.5 hidden sm:block">
                Solar EPC &amp; Electrical Infrastructure
              </span>
            </span>
          </NavLink>

          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => {
              const on = isActive(link.href);
              return (
                <NavLink
                  key={link.href}
                  href={link.href}
                  aria-current={on ? "page" : undefined}
                  className={`t-body-sm relative py-1 transition-colors ${
                    on ? "font-medium text-ink" : "hover:text-ink"
                  }`}
                >
                  {link.label}
                  {on && (
                    <span className="absolute -bottom-[26px] left-0 right-0 h-[2px] bg-primary-600" />
                  )}
                </NavLink>
              );
            })}
            <NavLink href="/contact" className="btn btn-primary ml-2">
              Request a survey
            </NavLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-2.5 py-2 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-menu"
          >
            <span className="label">{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="flex w-5 flex-col gap-[4px]">
              <span className={`h-[1.5px] bg-ink transition-transform ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-[1.5px] bg-ink transition-transform ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>

        <div
          id="main-menu"
          className={`overflow-hidden border-t border-rule bg-paper transition-all duration-200 lg:hidden ${
            open ? "max-h-96" : "max-h-0 border-t-0"
          }`}
        >
          <ul className="mx-auto max-w-[1340px] px-5">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-rule last:border-b-0">
                <NavLink
                  href={link.href}
                  className={`t-body block py-4 ${
                    isActive(link.href) ? "font-medium text-ink" : ""
                  }`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-[1340px] px-5 py-5">
            <NavLink href="/contact" className="btn btn-primary w-full">
              Request a survey
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
