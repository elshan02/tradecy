"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import "./PhotoGallery.css";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="grid-3">
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            className="gallery-card gallery-clickable"
            onClick={() => setActiveIndex(index)}
            role="button"
            tabIndex={0}
            aria-label={`View full-screen: ${photo.caption || photo.alt}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(index);
              }
            }}
            >
        <div className="gallery-img-wrap">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={800}
            height={600}
            className="gallery-img"
          />
        </div>
        {photo.caption && (
          <figcaption className="gallery-caption">
            {photo.caption}
          </figcaption>
        )}
      </figure>
    ))}
  </div>

  {/* Full-Screen Lightbox Overlay */}
  {activePhoto && activeIndex !== null && (
    <div
      className="lightbox-backdrop"
      onClick={() => setActiveIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label="Full-screen project photo viewer"
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={() => setActiveIndex(null)}
        aria-label="Close photo viewer"
      >
        ✕
      </button>

      {photos.length > 1 && (
        <button
          type="button"
          className="lightbox-nav lightbox-prev"
          aria-label="Previous photo"
          onClick={(e) => {
            e.stopPropagation();
            setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
          }}
        >
          ‹
        </button>
      )}

      <div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={activePhoto.src}
          alt={activePhoto.alt}
          width={1400}
          height={1050}
          className="lightbox-img"
          priority
        />
        <div className="lightbox-footer">
          <span>{activePhoto.caption || activePhoto.alt}</span>
          <span className="lightbox-counter">
            {activeIndex + 1} / {photos.length}
          </span>
        </div>
      </div>

      {photos.length > 1 && (
        <button
          type="button"
          className="lightbox-nav lightbox-next"
          aria-label="Next photo"
          onClick={(e) => {
            e.stopPropagation();
            setActiveIndex((activeIndex + 1) % photos.length);
          }}
        >
          ›
        </button>
      )}
    </div>
  )}
</>
  )
}