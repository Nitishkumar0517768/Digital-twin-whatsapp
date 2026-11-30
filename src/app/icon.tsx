import { ImageResponse } from "next/og";

// Replaces the default Next.js favicon with the brand mark — Digital Twin
// circular blue D badge — matching the sidebar logo in `src/components/layout/sidebar.tsx`.
// Next.js renders this at build time and auto-injects <link rel="icon"> into <head>.
//
// This route takes precedence over src/app/favicon.ico, which is the
// Next.js default and can stay on disk harmlessly (or be removed).

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            stroke="#1c69d4"
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M 35 28 H 47 C 59.15 28 69 37.85 69 50 C 69 62.15 59.15 72 47 72 H 35 V 28 Z"
            fill="#1c69d4"
            fillRule="evenodd"
            clipRule="evenodd"
          />
          <path
            d="M 45 38 H 47 C 53.63 38 59 43.37 59 50 C 59 56.63 53.63 62 47 62 H 45 V 38 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
