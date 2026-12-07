import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8dfd6] bg-[#f7f6f0] text-[#1f4431] transition-all duration-300 hover:border-[#e2aa28] hover:bg-[#fff7df] focus:outline-none focus:ring-2 focus:ring-[#e2aa28] dark:border-white/20 dark:bg-white/10 dark:text-[#f3cf70] dark:hover:bg-white/15"
    >
      {isDark ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
        </svg>
      )}
    </button>
  );

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-[#315740] bg-[#173a29]/95 text-white shadow-lg shadow-[#10291d]/10 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#10271c]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="#home" onClick={() => setMenuOpen(false)} className="group inline-flex items-center gap-2">
          <img src="/logo.jpeg" alt="RoySmithDev Logo" className="h-10 w-auto rounded-lg object-contain md:h-11" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="relative py-2 text-sm font-medium text-white/80 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-[#e2aa28] after:transition-all after:duration-300 hover:text-white hover:after:w-full">
              {link.name}
            </a>
          ))}
          {themeButton}
        </div>

        <div className="flex items-center gap-3 md:hidden">
          {themeButton}
          <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[#e2aa28] hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#e2aa28]">
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6 6 18" /></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 px-6 pb-5 pt-3 md:hidden">
          <div className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#204a34] p-3 shadow-xl shadow-black/20">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-medium text-white/85 transition-colors duration-200 hover:bg-[#e2aa28]/15 hover:text-[#f3cf70]">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
