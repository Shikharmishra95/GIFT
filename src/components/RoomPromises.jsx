import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import confetti from 'canvas-confetti'
import { giftConfig } from '../data/giftConfig'
import { soundManager } from '../utils/soundEffects'

export default function RoomPromises({ onComplete }) {
  const [checkedIds, setCheckedIds] = useState({})
  const [sealed, setSealed] = useState(false)

  const promises = giftConfig.promises
  const checkedCount = Object.values(checkedIds).filter(Boolean).length
  const allChecked = checkedCount === promises.length

  const togglePromise = (id) => {
    if (sealed) return
    soundManager.playPop()
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSeal = () => {
    if (!allChecked || sealed) return
    setSealed(true)
    soundManager.playStamp()
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#F23F76', '#FFA6C1', '#FFD77A', '#FFFFFF'],
    })
    setTimeout(() => {
      onComplete()
    }, 1850)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="w-full max-w-md mx-auto px-5 pt-10 pb-6 flex flex-col items-center text-center"
    >
      <p className="font-sans text-xs font-medium tracking-wider text-[#8C5B19]">
        Room 5 · Birthday Wishes
      </p>
      <h2 className="mt-1 font-serif font-bold text-2xl sm:text-3xl text-[#331B24]">
        Tick the wishes you&apos;ll <span className="italic text-[#8E1C46]">keep.</span>
      </h2>

      {/* Promises Card */}
      <div className="mt-6 w-full bg-[#FFFDF9]/92 backdrop-blur-md border border-[#DFBC7D] rounded-2xl p-5 card-shadow relative overflow-hidden">
        <p className="font-serif italic text-xl text-[#4A1C2A]">Birthday Wishes</p>
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#8C5B19] mt-0.5 mb-4">
          for {giftConfig.recipientName} · from {giftConfig.senderName}
        </p>

        <div className="space-y-2.5 text-left">
          {promises.map((item, idx) => {
            const isChecked = Boolean(checkedIds[item.id])
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePromise(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition text-left ${
                  isChecked
                    ? 'bg-rose-50/70 border-rose-300'
                    : 'bg-[#FAF5EE] border-[#E7DCD2] hover:border-rose-200'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition ${
                    isChecked
                      ? 'bg-[#E6356C] border-[#E6356C] text-white'
                      : 'bg-white border-[#C9B5AC]'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <span className="font-sans text-xs sm:text-sm text-[#3F282B] font-medium">
                  <span className="text-[#9E757B] mr-1">{idx + 1}.</span>
                  <span className="mr-1.5">{item.icon}</span>
                  {item.text}
                </span>
              </button>
            )
          })}
        </div>

        {/* Diagonal Red Stamp */}
        {sealed && (
          <motion.div
            initial={{ scale: 2.2, opacity: 0, rotate: -22 }}
            animate={{ scale: 1, opacity: 1, rotate: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white/25 backdrop-blur-[1px]"
          >
            <div className="border-4 border-[#9E1B4D] text-[#9E1B4D] px-5 py-2 rounded-lg text-center shadow-sm bg-[#FFFDF9]/90">
              <p className="font-mono font-bold text-xl tracking-widest leading-none">
                SEALED
              </p>
              <p className="font-mono font-bold text-[10px] tracking-[0.26em] mt-1">
                BIRTHDAY WISHES
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* CTA Button */}
      <button
        type="button"
        disabled={!allChecked || sealed}
        onClick={handleSeal}
        className={`mt-6 w-full max-w-[260px] py-3 rounded-full font-semibold text-sm transition ${
          sealed
            ? 'bg-[#8E1C46] text-white opacity-90'
            : allChecked
            ? 'bg-[#8E1C46] text-white shadow-lg shadow-rose-900/20 hover:bg-[#741337]'
            : 'bg-amber-200/70 text-amber-700/60 cursor-not-allowed'
        }`}
      >
        {sealed
          ? 'Sealed ✨'
          : allChecked
          ? 'Make a birthday wish ✨'
          : `Tick every wish (${checkedCount}/${promises.length})`}
      </button>
    </motion.div>
  )
}
