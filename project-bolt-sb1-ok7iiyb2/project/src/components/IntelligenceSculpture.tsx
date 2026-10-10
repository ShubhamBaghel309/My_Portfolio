import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function IntelligenceSculpture() {
  const host = useRef<HTMLDivElement>(null);
  const reset = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    let loading = false;
    let generation = 0;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const load = async () => {
      if (media.matches || loading || disposed) return;
      loading = true;
      const attempt = ++generation;
      try {
        const { createSculpture } = await import('../three/sculpture');
        if (disposed || media.matches || attempt !== generation) return;
        const scene = createSculpture(element, () => setReady(false));
        cleanup = scene.dispose;
        reset.current = scene.reset;
        setReady(true);
      } catch { if (attempt === generation) loading = false; /* Keep the inline illustration. */ }
    };
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) void load(); });
    observer.observe(element);
    const preferenceChanged = () => {
      if (media.matches) { generation++; cleanup?.(); cleanup = undefined; reset.current = null; loading = false; setReady(false); }
      else void load();
    };
    media.addEventListener('change', preferenceChanged);
    return () => { disposed = true; generation++; observer.disconnect(); media.removeEventListener('change', preferenceChanged); cleanup?.(); reset.current = null; };
  }, []);
  return <div className={`sculpture ${ready ? 'is-ready' : ''}`}>
    <svg className="sculpture-fallback" viewBox="0 0 500 460" aria-hidden="true">
      <defs><linearGradient id="knot-color" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8baef1" /><stop offset=".48" stopColor="#234ed2" /><stop offset="1" stopColor="#142c77" /></linearGradient><linearGradient id="ring-color"><stop stopColor="#b1b8c8" /><stop offset=".5" stopColor="#f8faff" /><stop offset="1" stopColor="#79849d" /></linearGradient></defs>
      <ellipse cx="250" cy="382" rx="105" ry="14" fill="#142c77" opacity=".06" />
      <g transform="translate(250 224)"><ellipse rx="169" ry="72" transform="rotate(-34)" fill="none" stroke="url(#ring-color)" strokeWidth="8" /><ellipse rx="140" ry="115" transform="rotate(36)" fill="none" stroke="#b2c0dd" strokeWidth="2" />
        <path d="M0-97 C135-98 140 51 33 95 C-73 142-142 6-63-63 C16-132 133-48 94 34 C55 117-82 107-99 11 C-118-94 31-137 70-42 C114 60-46 106-70 22 C-96-60 24-102 58-19" fill="none" stroke="url(#knot-color)" strokeWidth="32" strokeLinecap="round" />
        <circle cx="-130" cy="81" r="13" fill="#2c54c4" /><circle cx="122" cy="-92" r="11" fill="#a7b3ca" /><circle cx="-78" cy="-102" r="7" fill="#718dcb" />
      </g>
    </svg>
    <div ref={host} className="sculpture-canvas" tabIndex={ready ? 0 : -1} role="group" aria-label="Interactive connected-intelligence sculpture" aria-describedby="sculpture-help" />
    <div className="sculpture-controls"><p id="sculpture-help">{ready ? 'Drag to rotate · arrow keys to explore' : 'An exploration of connected intelligence'}</p>{ready && <button className="icon-button" aria-label="Reset sculpture rotation" onClick={() => reset.current?.()}><RotateCcw size={14} /></button>}</div>
  </div>;
}
