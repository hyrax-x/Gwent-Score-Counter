import { useEffect, useState, type ReactElement } from "react";

interface FilterMetrics {
  dx: number;
  dy: number;
  blur: number;
}

export interface InnerTextShadowSvgProps {
  /** Filter ID referenced in CSS via filter: url(#id) */
  id?: string;
  /** Horizontal offset in rem (default: 0.0625rem = 1px at 16px root) */
  offsetXRem?: number;
  /** Vertical offset in rem (default: 0.125rem = 2px at 16px root) */
  offsetYRem?: number;
  /** Gaussian blur stdDeviation in rem (default: 0.125rem = 2px at 16px root) */
  blurRem?: number;
}

export function InnerTextShadowSvg({
  id = "score-3d-effect",
  offsetXRem = 0.0625,
  offsetYRem = 0.125,
  blurRem = 0.125,
}: InnerTextShadowSvgProps): ReactElement {
  const [metrics, setMetrics] = useState<FilterMetrics>({
    dx: 1,
    dy: 2,
    blur: 2,
  });

  useEffect(() => {
    const updateMetrics = (): void => {
      const rootFontSize = getComputedStyle(document.documentElement).fontSize;
      const rootPx = Number.parseFloat(rootFontSize) || 16;

      setMetrics({
        dx: offsetXRem * rootPx,
        dy: offsetYRem * rootPx,
        blur: blurRem * rootPx,
      });
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics);

    return () => {
      window.removeEventListener("resize", updateMetrics);
    };
  }, [offsetXRem, offsetYRem, blurRem]);

  const { dx, dy, blur } = metrics;

  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <defs>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          {/* Drop Shadow */}
          <feDropShadow
            dx={dx}
            dy={dy}
            stdDeviation={blur}
            floodColor="#000000"
            floodOpacity={0.75}
            result="drop"
          />

          {/* Dark Inner Shadow */}
          <feOffset in="SourceAlpha" dx={-dx} dy={-dy} />
          <feGaussianBlur stdDeviation={blur} result="blur-dark" />
          <feComposite
            operator="out"
            in="SourceAlpha"
            in2="blur-dark"
            result="inv-dark"
          />
          <feFlood floodColor="#000000" floodOpacity={0.25} />
          <feComposite operator="in" in2="inv-dark" result="inner-dark" />

          {/* Light Inner Shadow */}
          <feOffset in="SourceAlpha" dx={dx} dy={dy} />
          <feGaussianBlur stdDeviation={blur} result="blur-light" />
          <feComposite
            operator="out"
            in="SourceAlpha"
            in2="blur-light"
            result="inv-light"
          />
          <feFlood floodColor="#FFFFFF" floodOpacity={0.5} />
          <feComposite operator="in" in2="inv-light" result="inner-light" />

          {/* Merge Layers */}
          <feMerge>
            <feMergeNode in="drop" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="inner-dark" />
            <feMergeNode in="inner-light" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
