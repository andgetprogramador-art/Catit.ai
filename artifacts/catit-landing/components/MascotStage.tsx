"use client";

import { useState } from "react";
import Image from "next/image";

import type { TarkyMood } from "@/utils/tarkyMessages";

type MascotStageProps = {
  imageSrc?: string;
  alt?: string;
  className?: string;
  message?: string | null;
  isMessageOpen?: boolean;
  mood?: TarkyMood;
  onToggleMessage?: () => void;
};

const moodAnimation: Record<TarkyMood, string> = {
  idle: "",
  greeting: "mascot-jump",
  exploring: "mascot-explore",
  thinking: "mascot-think",
  excited: "mascot-jump",
};

export default function MascotStage({
  imageSrc = "/mascota.png",
  alt = "TARKY, el asistente virtual de CAtiT.ai",
  className = "",
  message = null,
  isMessageOpen = false,
  mood = "idle",
  onToggleMessage,
}: MascotStageProps) {
  const [isJumping, setIsJumping] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const handleMascotClick = () => {
    if (isJumping) return;

    if (onToggleMessage) {
      onToggleMessage();
      setIsJumping(true);
      window.setTimeout(() => {
        setIsJumping(false);
      }, 650);
      return;
    }

    setIsJumping(true);
    window.setTimeout(() => {
      setIsJumping(false);
    }, 650);
  };

  const moodClass = isJumping ? "mascot-jump" : moodAnimation[mood] ?? "";

  return (
    <div
      className={`mascot-stage ${className}`}
      aria-label="Escenario visual de TARKY"
    >
      {/* FUTURO: reemplazar este bloque por React Three Fiber Canvas */}
      <div className="mascot-glow" aria-hidden="true" />

      {message && isMessageOpen && (
        <div
          role="status"
          aria-live="polite"
          className="tarky-bubble"
        >
          {message}
        </div>
      )}

      <button
        type="button"
        onClick={handleMascotClick}
        aria-label="Interactuar con TARKY"
        aria-expanded={message ? isMessageOpen : undefined}
        className="relative z-10 grid cursor-pointer place-items-center overflow-hidden rounded-3xl border border-catit-primary/20 bg-white/[0.03] p-4 focus-visible:outline-none"
      >
        {imageFailed ? (
          <span
            aria-hidden="true"
            className="mascot-image grid place-items-center text-6xl"
          >
            🤖
          </span>
        ) : (
          <Image
            src={imageSrc}
            alt={alt}
            width={600}
            height={600}
            priority
            onError={() => setImageFailed(true)}
            className={`mascot-image ${moodClass}`}
          />
        )}
      </button>

      <style jsx>{`
        .tarky-bubble {
          position: absolute;
          top: 6%;
          left: 50%;
          transform: translateX(-100%);
          z-index: 20;
          max-width: min(240px, 60vw);
          padding: 10px 14px;
          border-radius: 14px;
          border: 1px solid rgba(180, 220, 225, 0.16);
          background: rgba(18, 32, 41, 0.92);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #f4f7f6;
          font-size: 0.8rem;
          line-height: 1.45;
          text-align: left;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
          animation: tarky-bubble-in 220ms ease-out both;
        }

        .tarky-bubble::after {
          content: "";
          position: absolute;
          bottom: -6px;
          right: 18px;
          width: 10px;
          height: 10px;
          transform: rotate(45deg);
          border-right: 1px solid rgba(180, 220, 225, 0.16);
          border-bottom: 1px solid rgba(180, 220, 225, 0.16);
          background: rgba(18, 32, 41, 0.92);
        }

        .mascot-explore {
          animation:
            mascot-explore 3.6s ease-in-out infinite,
            mascot-float 5s ease-in-out infinite;
        }

        .mascot-think {
          animation:
            mascot-think 2.4s ease-in-out infinite,
            mascot-float 5s ease-in-out infinite;
        }

        .mascot-jump {
          animation: mascot-jump 650ms cubic-bezier(0.2, 0.8, 0.3, 1);
        }

        @keyframes tarky-bubble-in {
          from {
            opacity: 0;
            transform: translateX(-100%) translateY(6px) scale(0.96);
          }

          to {
            opacity: 1;
            transform: translateX(-100%) translateY(0) scale(1);
          }
        }

        @keyframes mascot-explore {
          0%,
          100% {
            rotate: 0deg;
          }

          25% {
            rotate: -3deg;
          }

          75% {
            rotate: 3deg;
          }
        }

        @keyframes mascot-think {
          0%,
          100% {
            translate: 0 0;
          }

          50% {
            translate: 0 -6px;
          }
        }

        @media (max-width: 767px) {
          .tarky-bubble {
            top: 0;
            max-width: min(200px, 62vw);
            font-size: 0.74rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mascot-jump,
          .mascot-explore,
          .mascot-think {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}
