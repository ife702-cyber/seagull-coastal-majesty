import type { SVGProps } from "react";

/** Simple TikTok glyph (lucide has no official TikTok icon). */
export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.5 2h-2.9v14.1a2.7 2.7 0 1 1-2.2-2.65V10.5a5.8 5.8 0 1 0 5.1 5.75V9.1a6.9 6.9 0 0 0 4 1.28V7.44a4 4 0 0 1-4-4.03V2Z" />
    </svg>
  );
}
