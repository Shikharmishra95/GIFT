import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

function RoseWreathLoader() {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * 360) / 8
    const colors = ['#D4A24C', '#E86A8D', '#FFF6E8', '#9E1B4D']
    return { angle, fill: colors[i % colors.length] }
  })

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
        className="relative w-28 h-28"
      >
        {petals.map((p, idx) => (
          <div
            key={idx}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `rotate(${p.angle}deg) translate(38px) translate(-50%, -50%)`,
            }}
          >
            <div
              className="w-7 h-7 rounded-full shadow-sm border border-amber-200/80"
              style={{ backgroundColor: p.fill }}
            />
          </div>
        ))}
      </motion.div>
      <p className="mt-6 font-mono text-xs tracking-[0.35em] text-[#8C5B19]">LOADING</p>
    </div>
  )
}

export default function StoryScroll({ onNext }) {
  const [lockState, setLockState] = useState('locked')

  useEffect(() => {
    if (lockState === 'loading') {
      const t = setTimeout(() => {
        onNext()
      }, 1900)
      return () => clearTimeout(t)
    }
  }, [lockState, onNext])

  const handleUnlock = () => {
    if (lockState !== 'locked') return
    soundManager.playChime()
    setLockState('loading')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full relative overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {lockState === 'loading' ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center"
          >
            <RoseWreathLoader />
          </motion.div>
        ) : (
          <motion.div
            key="story"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-lg mx-auto px-6 pt-16 pb-24 flex flex-col items-center text-center"
          >
            <h2 className="font-script text-5xl sm:text-6xl text-[#7B133B] leading-tight">
              {giftConfig.intro.storyHeading}
            </h2>
            <p className="mt-2 font-serif text-lg sm:text-xl text-[#4E3135] font-medium">
              {giftConfig.intro.storySubheading}
            </p>

            {/* Real Couple Portrait in Champagne-Gold Keepsake Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
              transition={{ delay: 0.22, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 w-64 sm:w-72 bg-[#FFFDF9] p-3 pb-6 rounded-sm border border-[#EAD4AE] polaroid-shadow relative"
            >
              <div className="overflow-hidden rounded-[2px] bg-amber-50">
                <img
                  src={giftConfig.intro.coupleIllustration}
                  alt="Ujjwal and Khushi"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-2.5 font-hand text-xl text-[#6E1438] text-center">
                {giftConfig.intro.heroCaption}
              </p>
            </motion.div>

            {/* Scroll prompt */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="mt-8 flex flex-col items-center text-[#8C5B19]"
            >
              <span className="font-mono text-[11px] tracking-widest">scroll</span>
              <ChevronDown className="w-4 h-4 mt-1" />
            </motion.div>

            {/* Highlighted Birthday Quote Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 w-full bg-[#FFFDF9]/92 backdrop-blur-md border border-[#DFBC7D] rounded-2xl px-6 py-7 card-shadow relative"
            >
              <div className="flex justify-center gap-1.5 mb-4 text-[#D4A24C] text-xs">
                <span>✦</span>
                <span>♡</span>
                <span>✦</span>
              </div>
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#3F292B]">
                {giftConfig.intro.quoteLine1.map((part, i) => (
                  <span
                    key={i}
                    style={{ color: part.color }}
                    className={part.bold ? 'italic font-bold' : ''}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
              <p className="mt-2 font-serif text-lg sm:text-xl leading-relaxed text-[#3F292B]">
                {giftConfig.intro.quoteLine2.map((part, i) => (
                  <span
                    key={i}
                    style={{ color: part.color }}
                    className={part.bold ? 'italic font-bold' : ''}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            </motion.div>

            {/* Golden Heart Padlock */}
            <motion.button
              type="button"
              onClick={handleUnlock}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="mt-24 flex flex-col items-center group cursor-pointer focus:outline-none"
            >
              <svg
                width="74"
                height="82"
                viewBox="0 0 80 88"
                fill="none"
                className="drop-shadow-md group-hover:drop-shadow-lg transition-all"
              >
                <path
                  d="M24 36 V24 C24 14, 56 14, 56 24 V36"
                  stroke="#D4A24C"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M40 76 C40 76, 12 58, 12 38 C12 28, 20 22, 29 22 C35 22, 39 26, 40 30 C41 26, 45 22, 51 22 C60 22, 68 28, 68 38 C68 58, 40 76, 40 76 Z"
                  fill="#B52B5B"
                  stroke="#F3C96B"
                  strokeWidth="3"
                />
                <circle cx="40" cy="45" r="4.5" fill="#FFF3D6" />
                <path d="M38 48 L42 48 L43 58 L37 58 Z" fill="#FFF3D6" />
              </svg>
              <span className="mt-3 font-sans text-xs font-medium text-[#7D4B55] tracking-wide">
                tap to open
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
