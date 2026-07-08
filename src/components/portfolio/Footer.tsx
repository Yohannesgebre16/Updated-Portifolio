"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/Yohannesgebre16",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:yohannesgebre390@gmail.com",
    icon: Mail,
  },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left — Logo & Copyright */}
          <div className="flex flex-col sm:items-start items-center gap-1">
            <button
              onClick={() => scrollTo("home")}
              className="text-base font-bold tracking-tight text-foreground hover:text-cyan transition-colors duration-200"
            >
              Yohannes<span className="text-cyan">.</span>
            </button>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              &copy; {new Date().getFullYear()} Yohannes Gebre. Built with
              <Heart size={10} className="text-red-400 fill-red-400" />
              using Next.js
            </p>
          </div>

          {/* Center — Quick Links */}
          <div className="flex items-center gap-6">
            {["Home", "Skills", "Projects", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right — Social Icons */}
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-cyan/30 hover:bg-cyan/5 transition-all duration-200"
                  aria-label={link.label}
                >
                  <Icon size={15} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}