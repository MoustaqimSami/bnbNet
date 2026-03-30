import React, { useState } from "react";
import "./ImageGallery.css";

const FALLBACK_IMAGE = "../../assets/fallback.png";

export default function ImageGallery({ images = [] }) {
  // Ensure we always have at least 4 images using a fallback
  const baseImages = Array.isArray(images) ? images.filter(Boolean) : [];
  const galleryImages = [...baseImages];

  const MIN_IMAGES = 4;
  while (galleryImages.length < MIN_IMAGES) {
    galleryImages.push(FALLBACK_IMAGE);
  }

  const total = galleryImages.length;

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openModal = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const closeModal = () => setOpen(false);

  const next = () => setIndex((i) => (i + 1) % total);

  const prev = () => setIndex((i) => (i === 0 ? total - 1 : i - 1));

  const mainImage = galleryImages[0];
  const img1 = galleryImages[1];
  const img2 = galleryImages[2];
  const img3 = galleryImages[3];
  const img4 = galleryImages[4];

  return (
    <>
      <section className="gallery">
        {/* DESKTOP */}
        <div
          className="gallery-main gallery-main--desktop"
          onClick={() => openModal(0)}
        >
          <img src={mainImage || FALLBACK_IMAGE} alt="" />
        </div>

        <div className="gallery-grid">
          <div className="gallery-row">
            {img1 && (
              <div className="gallery-small" onClick={() => openModal(1)}>
                <img src={img1 || FALLBACK_IMAGE} alt="" />
              </div>
            )}

            {img2 && (
              <div className="gallery-small" onClick={() => openModal(2)}>
                <img src={img2 || FALLBACK_IMAGE} alt="" />
              </div>
            )}
          </div>

          <div className="gallery-row">
            {img3 && (
              <div className="gallery-small" onClick={() => openModal(3)}>
                <img src={img3 || FALLBACK_IMAGE} alt="" />
              </div>
            )}

            {img4 && (
              <div
                className="gallery-small gallery-last"
                onClick={() => openModal(4)}
              >
                <img src={img4 || FALLBACK_IMAGE} alt="" />
                <button className="gallery-show-all">Show all</button>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE / TABLET */}
        <div className="gallery-main gallery-main--mobile">
          <div className="gallery-main-track">
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className="gallery-main-slide"
                onClick={() => openModal(i)}
              >
                <img src={src || FALLBACK_IMAGE} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div className="gallery-modal">
          <div className="gallery-modal-bg" onClick={closeModal} />

          <div className="gallery-modal-content">
            <img
              src={galleryImages[index] || FALLBACK_IMAGE}
              alt=""
              className="gallery-lightbox-img"
            />
            <p className="gallery-count">
              {index + 1} / {total}
            </p>
          </div>

          {total > 1 && (
            <>
              <button className="gallery-prev" onClick={prev}>
                ‹
              </button>

              <button className="gallery-next" onClick={next}>
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
