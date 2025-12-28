/// <reference types="vite/client" />

declare module '*.png';
declare module '*.jpg';
declare module '*.svg';
declare module '*.webp';

// DotLottie Web Component type declaration
declare namespace JSX {
  interface IntrinsicElements {
    'dotlottie-wc': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        src?: string;
        autoplay?: boolean;
        loop?: boolean;
        speed?: number;
        direction?: 1 | -1;
        mode?: 'normal' | 'bounce';
        segment?: [number, number];
      },
      HTMLElement
    >;
  }
}
