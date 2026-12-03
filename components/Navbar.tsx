"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, Mail, Phone, MapPin, Link as LinkIcon, Github } from "lucide-react";

const navLinks = [
  { name: "Beranda", href: "#home" },
  { name: "Tentang", href: "#about" },
  { name: "Pengalaman", href: "#experience" },
  { name: "Proyek", href: "#projects" },
  { name: "Keterampilan", href: "#skills" },
  { name: "Pendidikan", href: "#education" },
  { name: "Sertifikat", href: "#certifications" },
  { name: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const { setTheme, theme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <nav
      className={`
        fixed z-50 top-0 w-full border-b border-border bg-background/80 backdrop-blur-md
        transition-all duration-300
        ${isScrolled ? "shadow-sm" : "transparent"}
      `}
      aria-label="Navigasi utama"
    >
      <div className="flex items-center justify-between px-6 py-4 lg:px-8">
        <Link href="#" className="flex items-center gap-2" aria-label="Beranda">
          <span className="font-bold text-xl tracking-tight">FN.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-accent text-foreground transition-colors"
            aria-label="Ubah tema"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-accent text-foreground transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Buka menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full border-t border-border bg-background p-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-2 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t flex gap-4">
            <a href="mailto:fardannurhidayat12@gmail.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <Mail className="w-4 h-4" /> Email
            </a>
            <a href="https://github.com/fardannurhidayat" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
