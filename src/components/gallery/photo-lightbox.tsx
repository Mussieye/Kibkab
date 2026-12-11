"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export type LightboxImage = {
  src: string;
  alt: string;
  caption?: string;
};

export function PhotoLightbox({ images }: { images: LightboxImage[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") {
        setOpen((index) => (index === null ? index : (index + 1) % images.length));
      }
      if (event.key === "ArrowLeft") {
        setOpen((index) =>
          index === null ? index : (index - 1 + images.length) % images.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, images.length]);

  if (images.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/[0.10] bg-[#111111] p-12 text-center">
        <p className="text-sm text-neutral-500">Photos for this album will be added soon.</p>
      </div>
    );
  }

  const current = open === null ? null : images[open];

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setOpen(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.07] bg-[#111111] text-left transition-transform duration-200 ease-out active:scale-[0.98]"
            aria-label={`Open ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 text-left text-[11px] font-medium text-neutral-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              View photo
            </span>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setOpen(null)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-black">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-sm text-neutral-300">
              <p>{current.caption || current.alt}</p>
              <p className="text-neutral-500">
                {open + 1} / {images.length}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setOpen((open - 1 + images.length) % images.length)
                }
                className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-200 transition-colors duration-200 hover:border-gold/40 hover:text-gold active:scale-[0.97]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-200 transition-colors duration-200 hover:border-gold/40 hover:text-gold active:scale-[0.97]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => setOpen((open + 1) % images.length)}
                className="rounded-full border border-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-200 transition-colors duration-200 hover:border-gold/40 hover:text-gold active:scale-[0.97]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
