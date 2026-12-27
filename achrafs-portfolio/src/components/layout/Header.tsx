import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { RESUME_PDF_PATH } from "../../data/resume";
import WritingNav from "../writing/WritingNav";

function NavigationLinks({ onNavigate, inlineWriting = false }: { onNavigate?: () => void; inlineWriting?: boolean }) {
  const linkStyle = "inline-flex min-h-target items-center font-medium hover:text-accent";
  return (
    <>
      <NavLink
        to="/work"
        onClick={onNavigate}
        className={`${linkStyle} aria-[current=page]:text-accent aria-[current=page]:underline underline-offset-4`}
      >
        Work
      </NavLink>
      <WritingNav onNavigate={onNavigate} inline={inlineWriting} />
      <NavLink
        to="/about"
        onClick={onNavigate}
        className={`${linkStyle} aria-[current=page]:text-accent aria-[current=page]:underline underline-offset-4`}
      >
        About
      </NavLink>
      <a
        href={RESUME_PDF_PATH}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={linkStyle}
      >
        Résumé
      </a>
      <Link to="/#contact" onClick={onNavigate} className={linkStyle}>Contact</Link>
    </>
  );
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      <a href="https://github.com/AchrafAzzaoui" aria-label="GitHub" target="_blank" rel="noopener noreferrer" className="grid size-target place-items-center hover:text-accent">
        <Github className="size-5" aria-hidden="true" />
      </a>
      <a href="https://www.linkedin.com/in/achraf-azzaoui/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="grid size-target place-items-center hover:text-accent">
        <Linkedin className="size-5" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { pathname, search } = useLocation();
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) menuRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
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
      <header className="site-header sticky top-0 z-40 border-b border-line bg-page">
        <Link
          to={{ pathname, search, hash: "#main-content" }}
          className="sr-only focus:not-sr-only focus:absolute focus:left-gutter focus:top-2 focus:z-10 focus:bg-page focus:p-3"
        >
          Skip to content
        </Link>
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-gutter py-4">
          <Link to="/" className="inline-flex min-h-target items-center font-display font-bold hover:text-accent">
            Achraf Azzaoui
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-x-5 md:flex lg:gap-x-8">
            <NavigationLinks />
          </nav>
          <div className="hidden md:block"><SocialLinks /></div>
          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen}
            aria-haspopup="dialog"
            aria-label="Open menu"
            onClick={() => {
              menuRef.current?.showModal();
              closeButton.current?.focus();
              setIsMenuOpen(true);
            }}
            className="grid size-target place-items-center md:hidden"
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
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
        <div className="ml-auto h-full w-[min(85%,24rem)] overflow-y-auto bg-page px-6 py-4">
          <button
            ref={closeButton}
            type="button"
            aria-label="Close menu"
            className="mb-6 grid size-target place-items-center hover:text-accent"
            onClick={closeMenu}
          >
            <X aria-hidden="true" />
          </button>
          <nav aria-label="Primary" className="flex flex-col gap-2 text-xl">
            <NavigationLinks onNavigate={closeMenu} inlineWriting />
          </nav>
          <div className="mt-4"><SocialLinks /></div>
        </div>
      </dialog>
    </>
  );
}
