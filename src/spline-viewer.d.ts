import type { DetailedHTMLProps, HTMLAttributes } from 'react';

// <spline-viewer> is a custom element registered by @splinetool/viewer.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { url?: string };
    }
  }
}
