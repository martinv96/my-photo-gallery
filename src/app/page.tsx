"use client";

import { useState, useEffect } from "react";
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
  onPhotoClick: (photo: Photo) => void;
};

function Modal({
  photo,
  onClose,
}: {
  photo: Photo | null;
  onClose: () => void;
}) {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      onClick={onClose} // clic sur l'arrière-plan
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-3xl font-bold z-50"
        aria-label="Fermer la modale"
      >
        &times;
      </button>

      <div
        className="relative w-full max-w-3xl h-[80vh]"
        onClick={(e) => e.stopPropagation()} // empêche la fermeture si clic sur l’image
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          className="object-contain"
          sizes="100vw"
        />
      </div>
    </div>
  );
}

function Section({ title, photos, onPhotoClick }: SectionProps) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative w-full aspect-[2/3] overflow-hidden rounded-lg shadow-md cursor-pointer group"
            onClick={() => onPhotoClick(photo)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutMe({ onPhotoClick }: { onPhotoClick: (photo: Photo) => void }) {
  const photo = photosMoi[0];

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 text-center">
      <h2 className="text-3xl font-bold mb-6">À propos de moi</h2>
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div
          className="relative w-48 h-64 rounded-xl overflow-hidden shadow-lg cursor-pointer"
          onClick={() => onPhotoClick(photo)}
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

function Gallery({ onPhotoClick }: { onPhotoClick: (photo: Photo) => void }) {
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

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle("dark", darkMode);
  }, [darkMode]);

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

      {/* Intro Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold mb-4">Voyage à Venise</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          Une promenade visuelle à travers les ruelles, les canaux et les
          couchers de soleil de Venise.
        </p>
      </section>

      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Gallery onPhotoClick={setSelectedPhoto} />
      </section>

      {/* About Me Section */}
      <AboutMe onPhotoClick={setSelectedPhoto} />

      {/* Modal */}
      <Modal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
        © 2025 - Martin Vallée - Tous droits réservés
      </footer>
    </div>
  );
}
