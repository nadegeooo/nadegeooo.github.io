import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { site } from "../site";
import { Masthead } from "./Masthead";
import { Sidebar } from "./Sidebar";

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Sticky footer: leave room at the bottom of the page for the footer.
  const footerRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const bump = () => {
      const style = getComputedStyle(footer);
      const height = footer.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
      document.body.style.paddingBottom = "0";
      document.body.style.marginBottom = `${height}px`;
    };
    bump();
    const observer = new ResizeObserver(bump);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Masthead />
      <div id="main" role="main">
        <Sidebar />
        <Outlet />
      </div>
      <div className="page__footer" ref={footerRef}>
        <footer>
          <div className="page__footer-copyright">
            &copy; {new Date().getFullYear()} {site.title}
          </div>
        </footer>
      </div>
    </>
  );
}

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} - ${site.title}` : site.title;
  }, [title]);
}

// The "single" page layout: a title, optional date line, then the content.
export function SinglePage({ title, meta, children }: { title: string; meta?: string; children: ReactNode }) {
  useTitle(title);
  return (
    <article className="page">
      <div className="page__inner-wrap">
        <header>
          <h1 className="page__title">{title}</h1>
          {meta && <p className="page__meta">{meta}</p>}
        </header>
        <section className="page__content">{children}</section>
      </div>
    </article>
  );
}

// The "archive" page layout used by Projects and CV.
export function ArchivePage({ title, children }: { title: string; children: ReactNode }) {
  useTitle(title);
  return (
    <div className="archive">
      <h1 className="page__title">{title}</h1>
      {children}
    </div>
  );
}
