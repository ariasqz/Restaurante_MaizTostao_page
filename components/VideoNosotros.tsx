'use client';

import { useEffect, useRef, useState } from 'react';
import { PlayIcon } from './icons';

const VIDEO_URL =
  'https://res.cloudinary.com/dwhbqktyy/video/upload/v1776996636/SaveClip.App_AQPBCTjjuiOuX9ss9krkCD_wHQfEeuD2clA1MxTYWHu_F_g7GxLNz2GbXMy83Kmcqc5Gjz3yeZVpfRediApCNh6B_x6le6v.mp4';

/**
 * Video "Conócenos": se reproduce en silencio y en bucle solo cuando está en pantalla
 * (no descarga ni gasta batería antes). Con "reducir movimiento" no arranca solo.
 */
export default function VideoNosotros() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <div className="vid">
      <video
        ref={ref}
        className="vid-media"
        muted
        loop
        playsInline
        preload="none"
        poster="/img/video-conocenos-poster.webp"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Video: el fogón de Maíz Tostáo"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>
      {!playing && (
        <button type="button" className="vid-play" aria-label="Reproducir video" onClick={() => ref.current?.play().catch(() => {})}>
          <PlayIcon />
        </button>
      )}
      <button type="button" className="vid-sound" onClick={toggleMute} aria-pressed={!muted}>
        {muted ? 'Activar sonido' : 'Silenciar'}
      </button>
    </div>
  );
}
