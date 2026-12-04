/* Count Up Component - Claymorphism themed with GSAP animation
   Usage: <CountUp end={1234} prefix="Rp" suffix="+" />
   or <CountUp end={5678} label="pelajar" />
*/

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

type CountUpProps = {
  /** Nilai akhir yang akan di-count ke (misal: 1234) */
  end: number
  /** Prefix sebelum angka (misal: "$", "Rp", "") */
  prefix?: string
  /** Suffix setelah angka (misal: "+", "%", "") */
  suffix?: string
  /** Label/tulisan deskripsi (misal: "pelajar", "kelas") */
  label?: string
  /** Durasi animasi dalam detik (default 1.5s) */
  duration?: number
  /** Delay animasi dalam detik (default 0s) */
  delay?: number
  /** Ukuran font dalam rem (default 4rem) */
  fontSize?: number
  /** Warna teks */
  color?: string
}

/**
 * CountUp - Counter animasi dengan GSAP.
 * Menganimasikan angka dari 0 ke nilai akhir. Hanya isi teks span angka
 * yang diubah, elemen lain tetap dikelola React.
 */
function CountUp({
  end,
  prefix = '',
  suffix = '',
  label,
  duration = 1.5,
  delay = 0,
  fontSize = 4,
  color = 'var(--color-primary)',
}: CountUpProps) {
  const valueRef = useRef<HTMLSpanElement>(null)
  const target = Math.max(0, end)

  useEffect(() => {
    const el = valueRef.current
    if (!el) return

    const format = (n: number) => `${prefix}${Math.floor(n).toLocaleString('id-ID')}${suffix}`

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = format(target)
      return
    }

    const counter = { val: 0 }
    el.textContent = format(0)

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        val: target,
        duration,
        delay,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = format(counter.val)
        },
        onComplete: () => {
          el.textContent = format(target)
        },
      })
    })

    return () => ctx.revert()
  }, [target, prefix, suffix, duration, delay])

  return (
    <div
      className="count-up-container cls"
      style={{
        fontSize: `${fontSize}rem`,
        color,
        textAlign: 'center',
        background: 'var(--color-card)',
        border: '2px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: 'var(--space-md) var(--space-lg)',
        boxShadow: 'var(--shadow-md)',
        minHeight: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-xs)',
        transition: 'box-shadow var(--dur-short) var(--ease-out), transform var(--dur-short) var(--ease-out)',
      }}
    >
      <span className="count-up-value" ref={valueRef}>
        {`${prefix}${target.toLocaleString('id-ID')}${suffix}`}
      </span>
      {label && <span className="count-up-label">{label}</span>}
    </div>
  )
}

export default CountUp
