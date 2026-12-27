import { MotionConfig } from "framer-motion";
import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from "react-router";
import { publishedContent } from "virtual:portfolio-content";
import {
  canonicalPath, getSitePages, metadataTags, metadataTitle, notFoundMetadata, SITE_URL,
} from "../../routes/metadata";
import { NotFound } from "../../routes/Pages";
import Header from "./Header";
import MainLayout from "./MainLayout";

const pages = new Map(getSitePages(publishedContent).map((page) => [page.path, page]));

function NavigationEffects() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef(location);
  const { pathname } = location;

  useEffect(() => {
    const page = pages.get(canonicalPath(pathname)) ?? notFoundMetadata;
    document.title = metadataTitle(page);

    for (const [attribute, name, value] of metadataTags(page)) {
      const current = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
      if (value === undefined) current?.remove();
      else {
        const meta = current ?? document.createElement("meta");
        meta.setAttribute(attribute, name);
        meta.content = value;
        if (!current) document.head.append(meta);
      }
    }

    const current = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (page.path) {
      const canonical = current ?? document.createElement("link");
      canonical.rel = "canonical";
      canonical.href = `${SITE_URL}${page.path}`;
      if (!current) document.head.append(canonical);
    } else current?.remove();
  }, [pathname]);

  useEffect(() => {
    const from = previous.current;
    previous.current = location;
    if (from === location || navigationType === "POP") return;
    if (location.hash) {
      let id: string;
      try {
        id = decodeURIComponent(location.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        return;
      }
    }
    if (location.pathname !== from.pathname) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [location, navigationType]);

  return null;
}

export default function SiteShell() {
  const { pathname } = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <MainLayout>
        {pages.has(canonicalPath(pathname)) ? <Outlet /> : <NotFound />}
      </MainLayout>
      <ScrollRestoration />
      <NavigationEffects />
    </MotionConfig>
  );
}
