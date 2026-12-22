import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

// Shows HTML rendered from Markdown at build time. Clicks on links within
// the site are handled by the router so the page doesn't fully reload.
export function Markdown({ html }: { html: string }) {
  const navigate = useNavigate();
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const link = (e.target as HTMLElement).closest("a");
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = link.getAttribute("href") ?? "";
    if (link.target || !href.startsWith("/") || href.startsWith("//") || /\.\w+$/.test(href.split(/[?#]/)[0])) return;
    e.preventDefault();
    navigate(href);
  };
  return <div className="markdown" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
