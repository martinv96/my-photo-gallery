"use client";

import { useState, useEffect, useCallback } from "react";
import useInView from "../../hooks/useInView";
import Image from "next/image";
import {
  photosIles,
  photosRuelles,
  photosSaintMarc,
  photosRialto,
  photosGondoles,
  photosMoi,
} from "./data/photos";

type Photo = {
  id: number;
  src: string;
  alt: string;
};

type SectionProps = {
  title: string;
  photos: Photo[];
  onPhotoClick: (photo: Photo, sectionPhotos: Photo[]) => void;
};

function Modal({
  photo,
  photos,
  onClose,
  onPhotoChange,
}: {
  photo: Photo | null;
  photos: Photo[];
  onClose: () => void;
  onPhotoChange: (photo: Photo | null) => void;
}) {
  const [displayedPhoto, setDisplayedPhoto] = useState<Photo | null>(photo);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  useEffect(() => {
    if (!photo) {
      setDisplayedPhoto(null);
      return;
    }

    if (photo.id === displayedPhoto?.id) return;

    // Détermine la direction
    if (displayedPhoto) {
      const currentIndex = photos.findIndex((p) => p.id === displayedPhoto.id);
      const newIndex = photos.findIndex((p) => p.id === photo.id);
      setDirection(newIndex > currentIndex ? "right" : "left");
    }

    setIsTransitioning(true);

    const timeout = setTimeout(() => {
      setDisplayedPhoto(photo);
      setIsTransitioning(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [photo, displayedPhoto, photos]);

  // Gestion des flèches (reste identique)
  const handleNext = useCallback(() => {
    if (!displayedPhoto) return;
    const currentIndex = photos.findIndex((p) => p.id === displayedPhoto.id);
    const nextPhoto = photos[(currentIndex + 1) % photos.length];
    onPhotoChange(nextPhoto);
  }, [displayedPhoto, photos, onPhotoChange]);

  const handlePrev = useCallback(() => {
    if (!displayedPhoto) return;
    const currentIndex = photos.findIndex((p) => p.id === displayedPhoto.id);
    const prevPhoto = photos[(currentIndex - 1 + photos.length) % photos.length];
    onPhotoChange(prevPhoto);
  }, [displayedPhoto, photos, onPhotoChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, onClose]);

  if (!displayedPhoto) return null;

  const currentIndex = photos.findIndex((p) => p.id === displayedPhoto.id);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-3xl font-bold z-50"
        aria-label="Fermer la modale"
      >
        &times;
      </button>

      <div
        className="relative flex items-center justify-center w-full h-full px-4 py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handlePrev}
          className="absolute left-6 md:left-8 text-white text-4xl font-bold z-50 rounded-full p-2 bg-black bg-opacity-40 hover:bg-opacity-70 hover:scale-125 transition shadow-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/70"
          aria-label="Image précédente"
        >
          ‹
        </button>

        <div className="relative flex items-center justify-center w-full h-full rounded-lg overflow-hidden">
          {/* Ancienne photo qui sort */}
          {isTransitioning && displayedPhoto && (
            <Image
              key={"old"}
              src={displayedPhoto.src}
              alt={displayedPhoto.alt}
              width={1600}
              height={1200}
              className={`object-contain w-full h-full max-w-[95vw] max-h-[95vh] transition-transform duration-300 absolute top-0 left-0 ${
                direction === "right"
                  ? "translate-x-0 animate-slide-out-left"
                  : "translate-x-0 animate-slide-out-right"
              }`}
              priority
            />
          )}

          {/* Nouvelle photo qui entre */}
          {!isTransitioning && photo && (
            <Image
              key={"new"}
              src={photo.src}
              alt={photo.alt}
              width={1600}
              height={1200}
              className={`object-contain w-full h-full max-w-[95vw] max-h-[95vh] transition-transform duration-300 absolute top-0 left-0 ${
                direction === "right"
                  ? "animate-slide-in-right"
                  : "animate-slide-in-left"
              }`}
              priority
            />
          )}

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black bg-opacity-60 px-3 py-1 rounded-md z-50">
            {currentIndex + 1} sur {photos.length}
          </div>
        </div>

        <button
          onClick={handleNext}
          className="absolute right-6 md:right-4 text-white text-4xl font-bold z-50 rounded-full p-2 bg-black bg-opacity-40 hover:bg-opacity-70 hover:scale-125 transition shadow-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/70"
          aria-label="Image suivante"
        >
          ›
        </button>
      </div>
    </div>
  );
}



function PhotoItem({
  photo,
  onPhotoClick,
  sectionPhotos,
}: {
  photo: Photo;
  onPhotoClick: (photo: Photo, sectionPhotos: Photo[]) => void;
  sectionPhotos: Photo[];
}) {
  const { ref, isInView } = useInView();

  return (
  <div
    ref={ref}
    className={`relative w-full aspect-[2/3] overflow-hidden rounded-lg shadow-md cursor-pointer group transition-opacity transition-transform duration-[1200ms] ease-in-out ${
      isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
    }`}
    onClick={() => onPhotoClick(photo, sectionPhotos)}
  >
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      className="object-cover transform group-hover:scale-105 transition-transform duration-300"
      sizes="(max-width: 768px) 100vw, 25vw"
    />
  </div>
);

}

function Section({ title, photos, onPhotoClick }: SectionProps) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {photos.map((photo) => (
          <PhotoItem
            key={photo.id}
            photo={photo}
            onPhotoClick={onPhotoClick}
            sectionPhotos={photos}
          />
        ))}
      </div>
    </section>
  );
}

function AboutMe({
  onPhotoClick,
}: {
  onPhotoClick: (photo: Photo, sectionPhotos: Photo[]) => void;
}) {
  const photo = photosMoi[0];
  return (
    <section className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h2 className="text-3xl font-bold mb-6">À propos de moi</h2>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div
          className="relative w-48 h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer"
          onClick={() => onPhotoClick(photo, photosMoi)}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="text-left max-w-md">
          <h3 className="text-2xl font-semibold">Martin Vallée</h3>
          <p className="text-gray-700 dark:text-gray-300 mt-2">
            Développeur web passionné, j’ai conçu ce site pour partager mon
            amour de la photographie et du voyage. Ce projet est aussi un
            terrain d’expérimentation créative, entre code et image.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Technologies utilisées : Next.js, TailwindCSS, Cloudinary
          </p>
        </div>
      </div>
    </section>
  );
}

function Gallery({
  onPhotoClick,
}: {
  onPhotoClick: (photo: Photo, sectionPhotos: Photo[]) => void;
}) {
  return (
    <>
      <Section title="Saint Marc" photos={photosSaintMarc} onPhotoClick={onPhotoClick} />
      <Section title="Ruelles" photos={photosRuelles} onPhotoClick={onPhotoClick} />
      <Section title="Rialto" photos={photosRialto} onPhotoClick={onPhotoClick} />
      <Section title="Gondoles" photos={photosGondoles} onPhotoClick={onPhotoClick} />
      <Section title="Îles" photos={photosIles} onPhotoClick={onPhotoClick} />
    </>
  );
}

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [currentSectionPhotos, setCurrentSectionPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handlePhotoClick = (photo: Photo, sectionPhotos: Photo[]) => {
    setSelectedPhoto(photo);
    setCurrentSectionPhotos(sectionPhotos);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-3xl font-extrabold">Venise</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Voyage à Venise</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Une promenade visuelle à travers les ruelles, les canaux et les
          couchers de soleil de Venise.
        </p>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Gallery onPhotoClick={handlePhotoClick} />
      </section>

      {/* About */}
      <AboutMe onPhotoClick={handlePhotoClick} />

      {/* Modal */}
      <Modal
        photo={selectedPhoto}
        photos={currentSectionPhotos}
        onClose={() => setSelectedPhoto(null)}
        onPhotoChange={setSelectedPhoto}
      />

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
        © 2025 Martin Vallée. Tous droits réservés.
      </footer>
    </div>
  );
}
