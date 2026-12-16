import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const stars = [[501, 51], [803, 39], [838, 22], [915, 75], [1031, 90], [1071, 22], [1138, 52], [1205, 21], [1371, 66]]
const lights = [[818, 304], [952, 181], [985, 256], [1082, 215], [1229, 88], [1363, 213], [1395, 267]]

export function NightScene({ suspended }: { suspended: boolean }) {
  const scene = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(motion.matches)
    sync()
    motion.addEventListener('change', sync)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(scene.current!)
    return () => { observer.disconnect(); motion.removeEventListener('change', sync) }
  }, [])

  return <div className="night" ref={scene} data-paused={paused !== false || suspended || !visible}>
    <div className="skyline" aria-hidden="true">
      <img src="/media/noite.webp" alt="" width="1672" height="941" fetchPriority="high"
        srcSet="/media/noite-860.webp 860w, /media/noite.webp 1672w"
        sizes="(max-width: 760px) 116vw, (max-width: 1070px) 827px, clamp(924px, 74.63vw, 1226px)"/>
      <svg viewBox="0 0 1672 941" fill="white">
        {stars.map(([x,y], i) => <path key={x} className="star" style={{ animationDelay: -i * .73 + 's' }}
          d={`M${x} ${y}m0 -9 1.6 7.4 7.4 1.6 -7.4 1.6 -1.6 7.4 -1.6 -7.4 -7.4 -1.6 7.4 -1.6Z`}/>)}
        <g className="meteor"><path d="m1090 15 106 -42 -100 46Z" fill="url(#tail)"/><circle cx="1092" cy="17" r="2.6"/></g>
        <defs><linearGradient id="tail"><stop stopColor="white"/><stop offset="1" stopColor="#57b8ff" stopOpacity="0"/></linearGradient></defs>
        {lights.map(([x,y], i) => <rect className="beacon" key={x} style={{ animationDelay: -i * .47 + 's' }}
          x={x - 2} y={y - 2} width="5" height="5" fill="#ffb8ec"/>)}
        <path className="typing" strokeWidth="5" stroke="#64dfff" d="M917 597h46"/>
        <path className="cursor" d="M968 591h6v11h-6Z"/>
        <path className="steam" stroke="#bdeaff" fill="none" strokeWidth="5" d="M638 650q-15 -24 3 -40t-1 -40t4 -38"/>
      </svg>
    </div>
    {paused !== null && <button type="button" className="motion-button" aria-label={paused ? 'Iniciar animação' : 'Pausar animação'}
      onClick={() => setPaused(!paused)}>
      {paused ? <Play size={15} fill="currentColor"/> : <Pause size={15} fill="currentColor"/>}
    </button>}
  </div>
}
