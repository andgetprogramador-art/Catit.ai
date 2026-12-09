
"use client";

import { useState } from "react";
import Image from "next/image";

type MascotStageProps = {
  imageSrc?: string;
  alt?: string;
  className?: string;
};

export default function MascotStage({
  imageSrc = "/mascot/tarky-placeholder.png",
  alt = "TARKY, el asistente virtual de CAtiT.ai",
  className = "",
}: MascotStageProps) {
  const [isJumping, setIsJumping] = useState(false);

  const handleMascotClick = () => {
    if (isJumping) return;

    setIsJumping(true);

    window.setTimeout(() => {
      setIsJumping(false);
    }, 650);
  };

  return (
    <div
      className={`mascot-stage ${className}`}
      aria-label="Escenario visual de TARKY"
    >
      {/* FUTURO: reemplazar este bloque por React Three Fiber Canvas */}
      <div className="mascot-glow" aria-hidden="true" />

      <button
        type="button"
        onClick={handleMascotClick}
        aria-label="Interactuar con TARKY"
        className="relative z-10 grid cursor-pointer place-items-center rounded-full focus-visible:outline-none"
      >
        <Image
          src={imageSrc}
          alt={alt}
          width={600}
          height={600}
          priority
          className={`mascot-image ${
            isJumping ? "mascot-jump" : ""
          }`}
        />
      </button>

      <style jsx>{`
        .mascot-jump {
          animation: mascot-jump 650ms cubic-bezier(0.2, 0.8, 0.3, 1);
        }

        @keyframes mascot-jump {
          0% {
            transform: translateY(0) scale(1);
          }

          35% {
            transform: translateY(-48px) scale(1.04);
          }

          65% {
            transform: translateY(-22px) scale(1.02);
          }

          100% {
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
