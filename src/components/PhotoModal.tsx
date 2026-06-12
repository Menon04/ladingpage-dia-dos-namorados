import { useEffect, useCallback } from "react";

interface PhotoModalProps {
  images: { caption: string; h: string }[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function PhotoModal({ images, currentIndex, onClose, onNavigate }: PhotoModalProps) {
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && currentIndex > 0) onNavigate(currentIndex - 1);
      if (e.key === "ArrowRight" && currentIndex < images.length - 1) onNavigate(currentIndex + 1);
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [close, currentIndex, images.length, onNavigate]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="bg-paper p-6 pb-10 shadow-2xl sm:p-8 sm:pb-14">
        <img
          src={`/momento-${currentIndex + 1}.jpeg`}
          alt={`Momento ${currentIndex + 1}`}
          className="max-h-[55vh] max-w-[85vw] object-contain sm:max-h-[70vh] sm:max-w-[70vw]"
        />
        <p className="font-hand mt-4 text-center text-2xl text-wine/80 sm:text-3xl">
          {images[currentIndex].caption}
        </p>
      </div>

      <button
        onClick={close}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-xl text-white transition-colors hover:bg-white/40"
        aria-label="Fechar"
      >
        ✕
      </button>
    </div>
  );
}
