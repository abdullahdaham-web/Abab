import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu as MenuIcon, X, ShoppingBag } from "lucide-react";

const links = [
  { to: "/", label: "Home", testid: "nav-home-link" },
  { to: "/menu", label: "Menu", testid: "nav-menu-link" },
  { to: "/about", label: "About", testid: "nav-about-link" },
  { to: "/reviews", label: "Reviews", testid: "nav-reviews-link" },
  { to: "/visit", label: "Visit", testid: "nav-visit-link" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FDFBF7]/85 backdrop-blur-md shadow-[0_4px_20px_rgba(92,80,70,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center gap-2 group"
        >
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#FFDAB9] flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform duration-500">
            <span className="font-display text-lg font-bold text-[#5C5046]">D</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-[#333]">Ding Tea</div>
            <div className="font-script text-sm text-[#B07A8C] -mt-1">Lilburn</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={l.testid}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#FFD1DC] text-[#333]"
                    : "text-[#5C5046] hover:bg-[#F5EBE1]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://www.dingtea.com"
          target="_blank"
          rel="noreferrer"
          data-testid="navbar-order-online-btn"
          className="hidden md:inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#5C5046] hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
        >
          <ShoppingBag className="h-4 w-4" strokeWidth={2} />
          Order Online
        </a>

        {/* Mobile toggle */}
        <button
          data-testid="nav-mobile-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden h-11 w-11 rounded-full bg-[#F5EBE1] flex items-center justify-center"
        >
          {open ? <X className="h-5 w-5 text-[#5C5046]" /> : <MenuIcon className="h-5 w-5 text-[#5C5046]" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          data-testid="nav-mobile-drawer"
          className="md:hidden bg-[#FDFBF7] border-t border-black/5 px-5 py-4 space-y-1"
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`${l.testid}-mobile`}
              end={l.to === "/"}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-2xl text-base font-semibold transition ${
                  isActive
                    ? "bg-[#FFD1DC] text-[#333]"
                    : "text-[#5C5046] hover:bg-[#F5EBE1]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href="https://www.dingtea.com"
            target="_blank"
            rel="noreferrer"
            data-testid="navbar-order-online-mobile-btn"
            className="mt-2 inline-flex items-center justify-center gap-2 w-full bg-[#333] text-[#FDFBF7] px-5 py-3 rounded-full text-sm font-semibold"
          >
            <ShoppingBag className="h-4 w-4" /> Order Online
          </a>
        </div>
      )}
    </header>
  );
};
