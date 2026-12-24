import { useState } from "react";
import type { Slide } from "../content";

// Photo slideshow for a project page: arrows (or the keyboard) step through
// the slides, and the caption changes with each one.
export function Gallery({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const slide = slides[index];

  return (
    <figure
      className="gallery"
      aria-roledescription="carousel"
      aria-label="Project photos"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="gallery__stage">
        {slide.video ? (
          <video
            key={slide.src}
            src={slide.src}
            poster={slide.poster}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img key={slide.src} src={slide.src} alt={slide.caption ?? ""} />
        )}
        {count > 1 && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => go(-1)} aria-label="Previous photo">
              ‹
            </button>
            <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => go(1)} aria-label="Next photo">
              ›
            </button>
          </>
        )}
      </div>
      <figcaption className="gallery__caption">
        {slide.caption && <span>{slide.caption}</span>}
        {count > 1 && (
          <span className="gallery__count">
            {index + 1} / {count}
          </span>
        )}
      </figcaption>
      {/* Load the neighbouring photos ahead of time so switching is instant. */}
      <div hidden>
        {[slides[(index + 1) % count], slides[(index - 1 + count) % count]]
          .filter((s) => !s.video)
          .map((s) => (
            <img key={s.src} src={s.src} alt="" loading="eager" />
          ))}
      </div>
    </figure>
  );
}
