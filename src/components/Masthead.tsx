import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { site } from "../site";

// Top menu bar. Like the old theme's "greedy" menu, links that don't fit on
// a narrow screen move into a drop-down behind the menu button.
export function Masthead() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const [visibleCount, setVisibleCount] = useState(site.nav.length);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useLayoutEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const list = linksRef.current;
    if (!nav || !list) return;
    const measure = () => {
      // Lay every link out, then count how many fit next to the button.
      setVisibleCount(site.nav.length);
      requestAnimationFrame(() => {
        const items = Array.from(list.children) as HTMLElement[];
        const available = nav.clientWidth - 60;
        let used = 0;
        let fit = 0;
        items.forEach((item, i) => {
          used += item.offsetWidth;
          if (i > 0 && used <= available) fit = i;
        });
        setVisibleCount(fit);
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // The current section's menu item is shown in bold, as before. A project
  // page sits under /portfolio/, so "Projects" is highlighted there too, but
  // only the item for the exact page is made unclickable (see _masthead.scss).
  const isCurrent = (url: string) => location.pathname.startsWith(url);
  const isThisPage = (url: string) => location.pathname === url;

  const shown = site.nav.slice(0, visibleCount);
  const hidden = site.nav.slice(visibleCount);

  return (
    <div className="masthead">
      <div className="masthead__inner-wrap">
        <div className="masthead__menu">
          <nav id="site-nav" className="greedy-nav" ref={navRef}>
            <ul className="visible-links" ref={linksRef}>
              <li className={`masthead__menu-item masthead__menu-item--lg persist${location.pathname === "/" ? " selected this-page" : ""}`}>
                <NavLink to="/" end>{site.title}</NavLink>
              </li>
              {shown.map((item) => (
                <li
                  className={`masthead__menu-item${isCurrent(item.url) ? " selected" : ""}${
                    isThisPage(item.url) ? " this-page" : ""
                  }`}
                  key={item.url}
                >
                  <NavLink to={item.url}>{item.title}</NavLink>
                </li>
              ))}
            </ul>
            {hidden.length > 0 && (
              <button
                className={`greedy-nav__toggle${open ? " close" : ""}`}
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                <span className="navicon"></span>
              </button>
            )}
            <ul className={`hidden-links${open && hidden.length > 0 ? "" : " hidden"}`}>
              {hidden.map((item) => (
                <li className="masthead__menu-item" key={item.url}>
                  <NavLink to={item.url}>{item.title}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
