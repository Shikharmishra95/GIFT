import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function GiftIntro({ onOpen }) {
  const handleTap = () => {
    soundManager.startBackgroundMusic(giftConfig.audio.backgroundSongUrl)
    soundManager.playChime()
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.55 },
      colors: ['#D4A24C', '#F3C96B', '#9E1B4D', '#FFFFFF'],
    })
    onOpen()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45 }}
      onClick={handleTap}
      className="min-h-screen w-full flex flex-col items-center justify-center px-6 cursor-pointer select-none relative overflow-hidden"
    >
      {/* Birthday Badge */}
      <motion.span
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-5 px-4 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-[#DFBC7D] font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C5B19] shadow-sm"
      >
        Birthday Special ✦
      </motion.span>

      <motion.div
        animate={{ y: [0, -7, 0], rotate: [0, 3, 0] }}
        transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
        className="mb-5"
      >
        {/* Luxury Berry & Champagne-Gold Birthday Gift Box SVG */}
        <svg
          width="174"
          height="174"
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg hover:scale-105 transition-transform duration-300"
        >
          {/* Golden Ribbon Bow Loops */}
          <path
            d="M88 50 C70 20, 38 26, 46 48 C50 60, 74 56, 88 52 Z"
            fill="#F3C96B"
            stroke="#591C30"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M92 50 C110 20, 142 26, 134 48 C130 60, 106 56, 92 52 Z"
            fill="#F3C96B"
            stroke="#591C30"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="52" r="7.5" fill="#D4952E" stroke="#591C30" strokeWidth="3" />

          {/* Box Lid (Berry Velvet) */}
          <rect
            x="28"
            y="54"
            width="124"
            height="26"
            rx="6"
            fill="#B52B5B"
            stroke="#591C30"
            strokeWidth="3.2"
          />
          {/* Box Body */}
          <rect
            x="36"
            y="80"
            width="108"
            height="72"
            rx="7"
            fill="#D64978"
            stroke="#591C30"
            strokeWidth="3.2"
          />
          {/* Vertical Gold Ribbon */}
          <rect
            x="80"
            y="54"
            width="20"
            height="98"
            fill="#F3C96B"
            stroke="#591C30"
            strokeWidth="2.8"
          />
          {/* Sketchy highlight & sparkles */}
          <path d="M46 92 L58 92 M46 100 L52 100" stroke="#FFF4E6" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 64 L66 64" stroke="#FFE4EB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 44 L22 52 M18 48 L26 48" stroke="#D4952E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M156 38 L156 46 M152 42 L160 42" stroke="#D4952E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-script text-5xl sm:text-6xl text-[#6E1438] text-center drop-shadow-sm"
      >
        {giftConfig.intro.giftLabel}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ delay: 0.5, repeat: Infinity, duration: 2.2 }}
        className="mt-3 font-sans text-xs sm:text-sm font-medium tracking-wide text-[#7E4D57] text-center"
      >
        {giftConfig.intro.giftHint}
      </motion.p>
    </motion.div>
  )
}
