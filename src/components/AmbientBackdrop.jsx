import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { giftConfig } from '../data/giftConfig'

const FLOATING_SPARKLES = [
  { id: 1, x: '10%', symbol: '✦', delay: 0, duration: 13, size: 13, drift: 24 },
  { id: 2, x: '26%', symbol: '♡', delay: 2.2, duration: 15, size: 12, drift: -20 },
  { id: 3, x: '45%', symbol: '✧', delay: 4.5, duration: 14, size: 14, drift: 18 },
  { id: 4, x: '66%', symbol: '✦', delay: 1.1, duration: 16, size: 11, drift: -22 },
  { id: 5, x: '84%', symbol: '♡', delay: 3.3, duration: 13, size: 13, drift: 16 },
]

const DRIFT_DIRECTIONS = [
  { fromX: -12, toX: 12, fromY: 8, toY: -10 },
  { fromX: 12, toX: -12, fromY: -8, toY: 10 },
  { fromX: -8, toX: 10, fromY: -10, toY: 8 },
]

export default function AmbientBackdrop({ darkPink = false }) {
  const photos = giftConfig.ambientPhotos
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % photos.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [photos.length])

  const drift = DRIFT_DIRECTIONS[idx % DRIFT_DIRECTIONS.length]

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Recognizable Dreamy Blurred Real Photos with Cinematic Pan & Ken Burns Zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={photos[idx]}
          initial={{
            opacity: 0,
            scale: 1.05,
            x: drift.fromX,
            y: drift.fromY,
          }}
          animate={{
            opacity: 1,
            scale: 1.13,
            x: drift.toX,
            y: drift.toY,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.9, ease: 'easeInOut' },
            scale: { duration: 7.2, ease: 'linear' },
            x: { duration: 7.2, ease: 'easeInOut' },
            y: { duration: 7.2, ease: 'easeInOut' },
          }}
          className="absolute inset-[-20px]"
        >
          <img
            src={photos[idx]}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center blur-[9px] saturate-[1.15] brightness-[1.03]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm Champagne Gold & Royal Berry Birthday Veil */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          darkPink
            ? 'bg-gradient-to-b from-[#6B0F33]/74 via-[#8F1644]/68 to-[#580B29]/78'
            : 'bg-gradient-to-b from-[#FDF7EE]/62 via-[#FBF1E3]/52 to-[#F6DFD8]/66'
        }`}
      />

      {/* Soft Radial Highlight & Warm Gold Edge Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: darkPink
            ? 'radial-gradient(circle at 50% 45%, rgba(243,201,107,0.14) 0%, rgba(55,6,26,0.4) 100%)'
            : 'radial-gradient(circle at 50% 42%, rgba(255,252,245,0.24) 0%, rgba(168,120,62,0.18) 100%)',
        }}
      />

      {/* Floating Champagne Gold Sparkles & Hearts */}
      {FLOATING_SPARKLES.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.x, fontSize: p.size }}
          initial={{ y: '105vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['105vh', '-10vh'],
            x: [0, p.drift, -p.drift * 0.5],
            opacity: [0, 0.55, 0.55, 0],
            rotate: [0, 140, 260],
          }}
          transition={{
            repeat: Infinity,
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
          }}
          className={`absolute top-0 ${
            darkPink ? 'text-amber-200/75' : 'text-[#C98F34]/65'
          }`}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  )
}
