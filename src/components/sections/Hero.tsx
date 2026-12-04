import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

type HeroProps = {
  onTrial: () => void;
};

function Hero({ onTrial }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner container">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-title-blue">Bahasa</span>
            <span className="hero-title-green">Mandarin,</span>
            <span className="hero-title-coral">Drawing</span>
            <span className="hero-title-blue">& Sempoa</span>
          </h1>
          <p className="hero-lede">Kelas bahasa untuk anak, dengan aktivitas yang mengajak mereka berani mencoba.</p>
          <div className="hero-actions">
            <motion.button className="button button--orange" type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={onTrial}>
              Coba kelas gratis <ArrowRight size={17} aria-hidden="true" />
            </motion.button>
            <a className="button button--quiet" href="#program">
              Lihat program
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <span className="hero-decoration hero-spark hero-spark--one" aria-hidden="true">
            <Sparkles size={30} />
          </span>
          <span className="hero-decoration hero-spark hero-spark--two" aria-hidden="true">
            <Sparkles size={20} />
          </span>
          <figure
            className="hero-photo photo-frame"
            data-slot="hero"
            data-alt="Anak sedang menggambar di tablet, ganti dengan foto ruang kelas Smart Tree Learning House"
            data-photo-credit="Shixart1985, CC BY 2.0"
          >
            <img src={`${import.meta.env.BASE_URL}images/Content%201.png`} alt="Tangan anak menggambar di tablet dengan stylus" fetchPriority="high" />
            {/* <figcaption className="hero-photo-caption" data-keep>
                Momen belajar anak
              </figcaption> */}
          </figure>
          <div className="hero-sticker" aria-label="Belajar bahasa">
            <span className="sticker-star" aria-hidden="true">
              ✦
            </span>
            <span>Let's Learn</span>
            <strong>Together!</strong>
          </div>
        </div>
      </div>
      <svg className="hero-wave" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 56C178 140 343 132 520 93C721 48 818 67 1001 51C1187 35 1283 5 1440 0V150H0Z" />
      </svg>
    </section>
  );
}

export default Hero;
