// Header.tsx
import { useState, useEffect, useRef } from "react";
import { RxLinkedinLogo } from "react-icons/rx";
import { FaGithub } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { motion } from "framer-motion";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const openMenu = () => {
    menuRef.current?.showModal();
    setIsMenuOpen(true);
  };
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-page">
        <nav className="flex items-center justify-between max-w-site mx-auto px-gutter py-3 gap-x-4">
          <div className="font-display font-bold text-fg">
            <a href="#home" className="inline-flex min-h-target items-center text-brand transition-colors hover:text-accent">
              Achraf Azzaoui
            </a>
          </div>
          <div className="hidden md:flex flex-wrap justify-center items-center gap-x-4 lg:gap-x-8">
            <a
              href="#about"
              className="inline-flex min-h-target items-center font-medium text-fg transition-colors hover:text-accent"
            >
              About
            </a>
            <a
              href="#experience"
              className="inline-flex min-h-target items-center font-medium text-fg transition-colors hover:text-accent"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="inline-flex min-h-target items-center font-medium text-fg transition-colors hover:text-accent"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-target items-center font-medium text-fg transition-colors hover:text-accent"
            >
              Projects
            </a>
          </div>
          <div className="hidden md:flex items-center gap-x-2">
            <a
              href="https://www.linkedin.com/in/achraf-azzaoui/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-target place-items-center text-fg hover:text-accent transition-colors"
            >
              <RxLinkedinLogo className="text-2xl" />
            </a>
            <a
              href="https://github.com/AchrafAzzaoui"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-target place-items-center text-fg hover:text-accent transition-colors"
            >
              <FaGithub className="text-xl" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-target items-center rounded-md border border-control px-4 font-semibold text-accent transition-colors hover:bg-accent-wash"
            >
              Contact
            </a>
          </div>
          <div className="md:hidden">
            <button
              type="button"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              aria-haspopup="dialog"
              aria-label="Open menu"
              onClick={openMenu}
              className="grid size-target place-items-center text-3xl text-fg"
            >
              <HiMenu />
            </button>
          </div>
        </nav>
      </header>

      <dialog
        id="mobile-menu"
        ref={menuRef}
        aria-label="Mobile menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-fg backdrop:bg-overlay/60"
        onClose={() => setIsMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        {isMenuOpen && (
          <motion.div
            className="h-full w-3/4 overflow-y-auto bg-page px-6 py-4 sm:w-1/2"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <button
              type="button"
              aria-label="Close menu"
              className="mb-6 grid size-target place-items-center text-3xl hover:text-accent"
              onClick={closeMenu}
              autoFocus
            >
              <HiX />
            </button>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              <a href="#about" onClick={closeMenu} className="inline-flex min-h-target items-center text-xl font-medium hover:text-accent">
                About
              </a>
              <a href="#experience" onClick={closeMenu} className="inline-flex min-h-target items-center text-xl font-medium hover:text-accent">
                Experience
              </a>
              <a href="#skills" onClick={closeMenu} className="inline-flex min-h-target items-center text-xl font-medium hover:text-accent">
                Skills
              </a>
              <a href="#projects" onClick={closeMenu} className="inline-flex min-h-target items-center text-xl font-medium hover:text-accent">
                Projects
              </a>
              <a href="#contact" onClick={closeMenu} className="mt-6 block rounded bg-accent py-3 text-center font-medium text-on-accent transition-colors hover:bg-accent-hover">
                Contact
              </a>
              <div className="mt-3 flex justify-center gap-4">
                <a
                  href="https://github.com/AchrafAzzaoui"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-target place-items-center text-2xl hover:text-accent"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/achraf-azzaoui/"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-target place-items-center text-2xl hover:text-accent"
                >
                  <RxLinkedinLogo />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </dialog>
    </>
  );
}
