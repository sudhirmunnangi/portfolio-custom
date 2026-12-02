import { useRef } from 'react';
export default function TiltCard({ children, className = '', style, ...props }) {
  const ref = useRef(null);
  function move(e) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    el.style.setProperty('--rx', `${(0.5-y)*8}deg`); el.style.setProperty('--ry', `${(x-.5)*10}deg`);
    el.style.setProperty('--mx', `${x*100}%`);el.style.setProperty('--my', `${y*100}%`);
  }
  function leave(){if(ref.current){ref.current.style.setProperty('--rx','0deg');ref.current.style.setProperty('--ry','0deg')}}
  return <div ref={ref} className={`tilt-card ${className}`} onPointerMove={move} onPointerLeave={leave} style={style} {...props}>{children}</div>;
}
