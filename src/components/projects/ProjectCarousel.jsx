import { useEffect, useState } from "react";

export default function ProjectCarousel({ slides = [], title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setIsExpanded(false);
  }, [title, slides]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  if (!slides.length) {
    return null;
  }

  const activeSlide = slides[activeIndex];

  const moveToSlide = (nextIndex) => {
    setActiveIndex((currentIndex) => {
      if (nextIndex < 0) {
        return slides.length - 1;
      }

      if (nextIndex >= slides.length) {
        return 0;
      }

      return nextIndex;
    });
  };

  return (
    <>
      <div className="overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-100 shadow-[0_18px_50px_rgba(15,23,42,0.04)]">
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const slideScale = slide.scale ?? 1;
            const isContain = slide.fit === "contain";
            const imageWidth = isContain ? "100%" : `${100 / slideScale}%`;
            const imageHeight = isContain ? "100%" : `${100 / slideScale}%`;

            return (
              <div
                key={`${slide.src}-${index}`}
                className={`absolute inset-0 transition duration-500 ease-out ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!isActive}
              >
                <button
                  aria-label={`Expand image ${index + 1}`}
                  className="absolute inset-0 h-full w-full cursor-zoom-in p-0 text-left"
                  onClick={() => setIsExpanded(true)}
                  type="button"
                >
                  <img
                    alt={slide.alt ?? title}
                    className={`absolute left-1/2 top-1/2 ${isContain ? "object-contain bg-slate-50 p-3 sm:p-5" : "object-cover"}`}
                    style={{
                      width: imageWidth,
                      height: imageHeight,
                      objectPosition: slide.position ?? "center",
                      transform: `translate(-50%, -50%) scale(${slideScale})`,
                    }}
                    src={slide.src}
                  />
                </button>

                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.01),rgba(15,23,42,0.08))]" />
              </div>
            );
          })}

          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/35 bg-white/70 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-600 backdrop-blur-sm sm:text-xs">
              {activeIndex + 1} of {slides.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                aria-label="Previous image"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/80 text-slate-700 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white hover:shadow-sm"
                onClick={() => moveToSlide(activeIndex - 1)}
                type="button"
              >
                ←
              </button>
              <button
                aria-label="Next image"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/80 text-slate-700 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white hover:shadow-sm"
                onClick={() => moveToSlide(activeIndex + 1)}
                type="button"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 px-4 py-4">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${slide.label ?? "slide"}-${index}`}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-8 bg-teal-600"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
                onClick={() => setActiveIndex(index)}
                type="button"
              />
            );
          })}
        </div>
      </div>

      {isExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 px-4 py-8 backdrop-blur-sm"
          onClick={() => setIsExpanded(false)}
          role="presentation"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-4xl border border-white/30 bg-white/20 shadow-[0_30px_120px_rgba(15,23,42,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/85 text-slate-800 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              onClick={() => setIsExpanded(false)}
              type="button"
            >
              ✕
            </button>

            <button
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-slate-800 shadow-sm transition duration-200 hover:-translate-y-[calc(50%+2px)] hover:bg-white hover:shadow-md"
              onClick={() => moveToSlide(activeIndex - 1)}
              type="button"
            >
              ←
            </button>

            <button
              aria-label="Next image"
              className="absolute right-16 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-slate-800 shadow-sm transition duration-200 hover:-translate-y-[calc(50%+2px)] hover:bg-white hover:shadow-md"
              onClick={() => moveToSlide(activeIndex + 1)}
              type="button"
            >
              →
            </button>

            <div className="bg-white/20 p-3 sm:p-5">
              <img
                alt={activeSlide.alt ?? title}
                className={`max-h-[82vh] w-full rounded-[1.4rem] object-contain ${activeSlide.fit === "contain" ? "bg-slate-50 p-4 sm:p-6" : "bg-slate-100"}`}
                style={{
                  objectPosition: activeSlide.position ?? "center",
                  transform: `scale(${activeSlide.scale ?? 1})`,
                  transformOrigin: "center center",
                }}
                src={activeSlide.src}
              />
            </div>

            <div className="flex items-center justify-center gap-2 px-4 pb-4 pt-2">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={`${slide.label ?? "expanded-slide"}-${index}`}
                    aria-label={`Go to image ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-8 bg-teal-600"
                        : "w-2.5 bg-slate-300 hover:bg-slate-400"
                    }`}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
