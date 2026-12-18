'use client';

import AnitaRig, { type AnitaAnim } from './AnitaRig';
import { useTapAnimation } from './useTapAnimation';

/** Anita decorativa que da un salto cuando la tocan. */
export default function AnitaSalta({ anim, width, height }: { anim: AnitaAnim; width: number; height?: number }) {
  const [jumping, jump] = useTapAnimation(1250);
  return (
    <div onClick={jump} data-clickable="" style={{ display: 'inline-block', cursor: 'pointer' }}>
      <AnitaRig anim={jumping ? 'salto' : anim} width={width} height={height} />
    </div>
  );
}
