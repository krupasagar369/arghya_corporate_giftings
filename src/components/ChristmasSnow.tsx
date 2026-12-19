"use client";

import { useEffect, useState } from "react";

function Snowflake() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path d="M50 50 V7 M36 18 L50 31 L64 18" />
        </g>
      ))}
    </svg>
  );
}

export default function ChristmasSnow() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const check = () => {
      setActive(
        new Date() < new Date("2027-01-01T00:00:00+05:30")
      );
    };

    check();
    const timer = window.setInterval(check, 60000);
    return () => window.clearInterval(timer);
  }, []);

  if (!active) return null;

  return (
    <>
      <div className="christmas-snow" aria-hidden="true">
        {Array.from({ length: 70 }, (_, i) => {
          const isCrystal = i % 4 === 0;
          const size = isCrystal
            ? 10 + (i % 10)
            : 2 + (i % 4);

          return (
            <span
              key={i}
              className={`snow-particle ${
                isCrystal ? "crystal" : "snow-dot"
              }`}
              style={{
                left: `${(i * 37.71) % 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDuration: `${10 + (i % 12)}s`,
                animationDelay: `-${i * 0.83}s`,
                opacity: isCrystal ? 1 : 0.8,
              }}
            >
              {isCrystal && <Snowflake />}
            </span>
          );
        })}
      </div>

      <style jsx>{`
        .christmas-snow {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 9999;
        }

        .snow-particle {
          position: absolute;
          top: -25px;
          animation: snowfall linear infinite;
          will-change: transform;
        }

        .crystal {
          filter: drop-shadow(
            0 1px 1px rgba(0, 0, 0, 0.25)
          );
        }

        .snow-dot {
          background: #ffffff;
          border-radius: 50%;
          box-shadow: 0 0 2px rgba(0, 0, 0, 0.15);
        }

        @keyframes snowfall {
          0% {
            transform: translate3d(0, -25px, 0)
              rotate(0deg);
          }

          50% {
            transform: translate3d(25px, 50vh, 0)
              rotate(90deg);
          }

          100% {
            transform: translate3d(-15px, 110vh, 0)
              rotate(180deg);
          }
        }

        @media (max-width: 768px) {
          .snow-particle:nth-child(n + 36) {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .christmas-snow {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
