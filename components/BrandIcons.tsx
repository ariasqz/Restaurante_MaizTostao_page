// Íconos de marca animados (hoja, hormiga, mazorca, fogón). La animación vive en app/maiz.css (.bi-*).
type P = { size?: number };

const Base = ({ size = 16, children }: P & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}>
    {children}
  </svg>
);

export const LeafIcon = (p: P) => (
  <Base {...p}>
    <g className="bi-a bi-swing">
      <path d="M14.6 7.4c-3.1-.3-5.4 1.8-6.6 5.1-1.2 3.25-2.7 5.9-5 7.4 3.95.95 8.4-.4 11.15-3.6 2.5-2.9 3.45-6.75.45-8.9z" />
      <path d="M12.7 7.7c1.05-.95 2.95-1.1 4.35.1M15.8 7.45c.2-1.9 1.3-3.4 3.1-4.2" />
    </g>
  </Base>
);

export const AntIcon = (p: P) => (
  <Base {...p}>
    <g className="bi-a bi-belly">
      <ellipse cx="17.1" cy="11.6" rx="4.4" ry="3.7" />
    </g>
    <ellipse cx="10.4" cy="12.1" rx="1.9" ry="1.45" />
    <circle cx="6" cy="10.8" r="2.05" />
    <path d="M5 9C4.5 7.5 3.5 6.6 2.3 6.4M6.8 8.9c.25-1.55 1.05-2.65 2.25-3.15M9.2 13.25 7 14.7l-1.2 2.8M10.4 13.55l-.45 4.2M11.6 13.25l2 1.75 1 2.6" />
  </Base>
);

export const CornIcon = (p: P) => (
  <Base {...p}>
    <g className="bi-a bi-pop">
      <path d="M6 6c0-1.65 1.3-3 2.95-3h6.1C16.7 3 18 4.35 18 6c0 6.1-2.9 15.25-6 15.25S6 12.1 6 6z" />
      <path d="M12 11c1.05 0 1.75 1.4 1.75 2.9s-.85 3.6-1.75 3.6-1.75-2.1-1.75-3.6.7-2.9 1.75-2.9z" />
    </g>
  </Base>
);

export const FireIcon = (p: P) => (
  <Base {...p}>
    <path d="M3.5 20.25 20.5 16.5M3.5 16.5l17 3.75" />
    <g className="bi-a bi-flame">
      <path d="M12 15.25c-2.75 0-4.5-1.85-4.5-4.25 0-2.65 2-3.85 2.75-6.5.95 1.25 1.35 2.4 1.3 3.45 1-.75 1.7-1.85 1.9-3.2 1.85 1.75 3.05 3.9 3.05 6.25 0 2.4-1.75 4.25-4.5 4.25z" />
    </g>
  </Base>
);
