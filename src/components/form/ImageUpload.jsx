"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { ACCEPTED_IMAGE_EXTENSIONS, MAX_IMAGES } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

/**
 * Optional photograph step. Files are validated locally for quick feedback and
 * again on the backend (by real content) before anything is stored.
 */
export default function ImageUpload({ images, onAdd, onRemove, error, dict }) {
  const t = dict.sell.upload;
  const files = dict.sell.upload.errors;
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function pickFiles(fileList) {
    const list = Array.from(fileList || []);
    if (list.length > 0) onAdd(list);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    pickFiles(event.dataTransfer.files);
  }

  const remaining = MAX_IMAGES - images.length;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[0.82rem] font-semibold text-forest">
          {t.label}
          <span className="ml-2 text-[0.68rem] font-normal uppercase tracking-[0.16em] text-muted/70">
            {t.optional}
          </span>
        </p>
        <span className="text-xs tabular-nums text-muted">
          {images.length} / {MAX_IMAGES}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted">{t.intro}</p>

      <label
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "mt-5 flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[2px] border border-dashed px-6 py-10 text-center transition-colors focus-within:border-terracotta focus-within:ring-2 focus-within:ring-terracotta/25",
          dragging
            ? "border-terracotta bg-terracotta/5"
            : "border-forest/25 bg-alabaster hover:border-terracotta/60 hover:bg-white",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_EXTENSIONS}
          multiple
          className="sr-only"
          onChange={(event) => pickFiles(event.target.files)}
        />
        <span
          aria-hidden
          className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/15 bg-white text-terracotta"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="M12 16V4m0 0L8 8m4-4 4 4M5 16v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-sm font-medium text-forest">{t.dropTitle}</span>
        <span className="text-xs text-muted">{t.dropHint}</span>
        <span className="mt-1 inline-flex h-10 items-center rounded-[2px] bg-forest px-4 text-xs font-medium text-ivory">
          {t.browse}
        </span>
      </label>

      <p className="mt-3 text-xs leading-relaxed text-muted/80">
        {t.requirements}
      </p>

      {error && (
        <p role="alert" className="mt-3 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      {images.length > 0 && (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image) => (
            <li
              key={image.id}
              className="group relative overflow-hidden border border-forest/15 bg-stone"
            >
              <div className="relative aspect-square">
                <img
                  src={image.preview}
                  alt={image.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => onRemove(image.id)}
                aria-label={`${t.remove}: ${image.name}`}
                className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-forest/85 text-ivory transition-colors hover:bg-terracotta sm:h-9 sm:w-9"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path
                    d="M6 6l12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <span className="block truncate bg-white px-2.5 py-2 text-[0.68rem] text-muted">
                {image.name}
              </span>
            </li>
          ))}
        </ul>
      )}

      {remaining === 0 && (
        <p className="mt-3 text-xs text-muted">{files.count}</p>
      )}
    </div>
  );
}
