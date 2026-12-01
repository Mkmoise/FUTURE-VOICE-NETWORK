"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./LearningGallery.module.css";

const photos = [
    {
        src: "/logos/fvn-tuition.pic1.jpeg",
        caption: "Every lesson is a step towards a brighter future.",
    },
    {
        src: "/logos/fvn-tuition.pic2.jpeg",
        caption: "Learning today, building possibilities for tomorrow.",
    },
    {
        src: "/logos/fvn-tuition.pic3.jpeg",
        caption: "Every opportunity to learn is an opportunity to grow.",
    },
    {
        src: "/logos/fvn-tuition.pic4.jpeg",
        caption: "Together, we create space for learning and progress.",
    },
    {
        src: "/logos/fvn-tuition.pic5.jpeg",
        caption: "Small steps today, brighter possibilities tomorrow.",
    },
];

export default function LearningGallery() {
    const [activeIndex, setActiveIndex] = useState(null);

    const closeViewer = () => setActiveIndex(null);

    const showPrevious = () => {
        setActiveIndex((current) =>
            current === 0 ? photos.length - 1 : current - 1
        );
    };

    const showNext = () => {
        setActiveIndex((current) =>
            current === photos.length - 1 ? 0 : current + 1
        );
    };

    useEffect(() => {
        if (activeIndex === null) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") closeViewer();
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeIndex]);

    return (
        <section className={styles.gallerySection}>
            <div className="container">
                <div className={styles.galleryHeading}>
                    <span className={styles.eyebrow}>
                        A GLIMPSE INTO OUR PROGRAMMES
                    </span>

                    <h2>Learning in Action</h2>

                    <p>
                        A few moments from our Holiday Tuition Programme,
                        celebrating learning, growth and the pursuit of knowledge.
                    </p>
                </div>

                <div className={styles.galleryGrid}>
                    {photos.map((photo, index) => (
                        <article className={styles.photoCard} key={photo.src}>
                            <button
                                type="button"
                                className={styles.photoButton}
                                onClick={(event) => {
                                    if (event.target.closest("span")) {
                                        setActiveIndex(index);
                                    }
                                }}
                                aria-label={`View photograph ${index + 1}`}
                            >
                                <Image
                                    src={photo.src}
                                    alt={`Future Voice Network holiday tuition photograph ${index + 1}`}
                                    width={800}
                                    height={600}
                                    className={styles.galleryImage}
                                />
                                <span className={styles.viewIcon}>View photo ↗</span>
                            </button>

                            <p className={styles.caption}>{photo.caption}</p>
                        </article>
                    ))}
                </div>
            </div>

            {activeIndex !== null && (
                <div
                    className={styles.lightbox}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Photograph viewer"
                    onClick={closeViewer}
                >
                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={closeViewer}
                        aria-label="Close photograph viewer"
                    >
                        &times;
                    </button>

                    <button
                        type="button"
                        className={`${styles.navigationButton} ${styles.previousButton}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            showPrevious();
                        }}
                        aria-label="Previous photograph"
                    >
                        &#10094;
                    </button>

                    <div
                        className={styles.viewerContent}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <Image
                            src={photos[activeIndex].src}
                            alt={`Future Voice Network holiday tuition photograph ${activeIndex + 1}`}
                            width={1600}
                            height={1200}
                            className={styles.fullImage}
                        />

                        <p className={styles.viewerCaption}>
                            {photos[activeIndex].caption}
                        </p>

                        <span className={styles.photoCounter}>
                            {activeIndex + 1} / {photos.length}
                        </span>
                    </div>

                    <button
                        type="button"
                        className={`${styles.navigationButton} ${styles.nextButton}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            showNext();
                        }}
                        aria-label="Next photograph"
                    >
                        &#10095;
                    </button>
                </div>
            )}
        </section>
    );
}
