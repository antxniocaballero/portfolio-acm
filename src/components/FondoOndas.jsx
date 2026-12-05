import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ANCHO = 1440
const ALTO = 800
const NUM_ONDAS = 14

const PARTICULAS = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 73) % 100,
  y: (i * 41) % 100,
  r: 1.5 + (i % 3),
  d: 6 + (i % 5) * 2,
}))

function generarOnda(i) {
  const base = 260 + i * 20
  const amplitud = 60 + (i % 4) * 14
  const puntos = []
  for (let x = -200; x <= ANCHO + 200; x += 20) {
    const y =
      base +
      Math.sin((x / ANCHO) * Math.PI * 2 + i * 0.35) * amplitud +
      Math.cos(x / 240 + i) * 10
    puntos.push(`${x},${y.toFixed(1)}`)
  }
  return 'M' + puntos.join(' L')
}

export default function FondoOndas() {
  const reducir = useReducedMotion()
  const ondas = useMemo(() => Array.from({ length: NUM_ONDAS }, (_, i) => generarOnda(i)), [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {ondas.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            strokeWidth={1}
            className="stroke-zinc-300 dark:stroke-zinc-700"
            opacity={0.5 + (i % 3) * 0.1}
            animate={reducir ? undefined : { x: [0, i % 2 ? -90 : 90, 0] }}
            transition={
              reducir
                ? undefined
                : { duration: 14 + i * 0.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }
            }
            d={d}
          />
        ))}
      </svg>

      {PARTICULAS.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-zinc-300 dark:bg-zinc-600"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.r * 2, height: p.r * 2 }}
          animate={reducir ? undefined : { y: [0, -18, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={reducir ? undefined : { duration: p.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}