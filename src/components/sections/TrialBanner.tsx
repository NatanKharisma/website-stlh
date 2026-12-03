import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'

type TrialBannerProps = {
  onTrial: () => void
}

function TrialBanner({ onTrial }: TrialBannerProps) {
  return (
    <section className="trial-banner-wrap" aria-labelledby="trial-banner-title">
      <div className="trial-banner">
        <Sparkles className="trial-spark trial-spark--left" size={25} aria-hidden="true" />
        <div>
          <h2 id="trial-banner-title">Yuk, bantu anak percaya diri bicara bahasa Inggris.</h2>
          <p>Mulai dengan mengenal kelas percobaan Smart Tree Learning House.</p>
        </div>
        <motion.button
          className="button button--yellow"
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onTrial}
        >
          Daftar free trial <ArrowRight size={16} aria-hidden="true" />
        </motion.button>
        <Sparkles className="trial-spark trial-spark--right" size={19} aria-hidden="true" />
      </div>
    </section>
  )
}

export default TrialBanner
