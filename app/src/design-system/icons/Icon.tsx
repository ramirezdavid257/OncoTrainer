import React from 'react';
import styles from './Icon.module.css';

export interface IconProps {
  name: string;
  size?: 'sm' | 'md';
  strokeWidth?: number;
  className?: string;
}

interface PathDef {
  d?: string;
  circle?: boolean;
  fillPath?: string;
}

const PATHS: Record<string, PathDef[]> = {
  check: [{ d: 'M5 13l4 4L19 7' }],
  clock: [{ circle: true }, { d: 'M12 7v5l3 3' }],
  alert: [
    {
      d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
    }
  ],
  bookmark: [{ d: 'M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z' }],
  share: [
    {
      d: 'M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z'
    }
  ],
  info: [{ circle: true }, { d: 'M12 8v.01M12 11v5' }],
  external: [{ d: 'M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' }],
  search: [{ d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' }],
  chevron: [{ d: 'M19 9l-7 7-7-7' }],
  bolt: [{ d: 'M13 10V3L4 14h7v7l9-11h-7z' }],
  doc: [
    {
      d: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
    }
  ],
  home: [
    {
      d: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
    }
  ],
  book: [
    {
      d: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
    }
  ],
  clipboard: [
    {
      d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
    }
  ],
  flask: [
    {
      d: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z'
    }
  ],
  user: [{ d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' }],
  x: [{ d: 'M6 18L18 6M6 6l12 12' }],
  sun: [
    {
      d: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
    }
  ],
  moon: [{ d: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z' }],
  volume: [{ d: 'M11 5L6 9H2v6h4l5 4V5z' }, { d: 'M15.54 8.46a5 5 0 010 7.07' }],
  volumeMute: [{ d: 'M11 5L6 9H2v6h4l5 4V5z' }, { d: 'M23 9l-6 6m0-6l6 6' }],
  arrowDown: [
    {
      fillPath:
        'M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
    }
  ]
};

export function Icon({ name, size, strokeWidth = 1.8, className = '' }: IconProps): React.ReactElement | null {
  const parts = PATHS[name] || [];
  const classes = [styles.ico, size === 'sm' ? styles.sm : '', size === 'md' ? styles.md : '', className]
    .filter(Boolean)
    .join(' ');

  if (!parts.length) {
    return null;
  }

  if (parts[0]?.fillPath) {
    return (
      <svg className={classes} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={parts[0].fillPath} />
      </svg>
    );
  }

  return (
    <svg
      className={classes}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {parts.map((p, i) =>
        p.circle ? (
          <circle key={i} cx={12} cy={12} r={9} strokeWidth={strokeWidth} />
        ) : (
          <path
            key={i}
            d={p.d}
            strokeWidth={strokeWidth}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        )
      )}
    </svg>
  );
}

export default Icon;
