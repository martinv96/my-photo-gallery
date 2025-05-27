"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { photos } from "../data/photos";

export const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<null | typeof photos[0]>(null);

  // Bloquer le scroll de la page quand modale ouverte
  useEffect(() => {
    if (selectedPhoto) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Cleanup au cas où le composant se démonte
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedPhoto]);

  return (
    <>
      <div className="p-4 grid grid-cols-2 gap-6 max-w-4xl mx-auto">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="overflow-hidden rounded-lg shadow-lg cursor-pointer"
            onClick={() => setSelectedPhoto(photo)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={200}
              height={300}
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:scale-110"
              priority
            />
          </div>
        ))}
      </div>

      {/* Modale */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedPhoto(null)}
          style={{ overflowY: "auto" }} // scroll interne de la modale si besoin
        >
          <div
            className="relative max-w-4xl max-h-[90vh] p-4"
            onClick={(e) => e.stopPropagation()}
            style={{ overflowY: "auto" }} // scroll interne
          >
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              width={800}
              height={1200}
              className="object-contain rounded-lg shadow-lg"
              priority
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-2 right-2 text-white text-3xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center"
              aria-label="Fermer la modale"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </>
  );
};
