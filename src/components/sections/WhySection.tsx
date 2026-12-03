import { Heart, Lightbulb, Star, Users } from 'lucide-react'

const moments = [
  {
    title: 'Belajar Lewat Bermain',
    detail: 'Anak belajar dengan cara yang menyenangkan.',
    tone: 'coral',
    icon: Heart,
    src: `${import.meta.env.BASE_URL}images/Super.jpeg`,
    alt: 'Anak tersenyum di dalam kostum astronot dari kardus.',
    width: 736,
    height: 920,
  },
  {
    title: 'Aktivitas Kreatif',
    detail: 'Mengembangkan potensi anak secara kreatif.',
    tone: 'blue',
    icon: Star,
    src: `${import.meta.env.BASE_URL}images/Social%20media%20designe.jpeg`,
    alt: 'Anak memegang kuas di ruang kelas dengan dekorasi warna-warni.',
    width: 736,
    height: 920,
  },
  {
    title: 'Imajinasi Tanpa Batas',
    detail: 'Menumbuhkan daya imajinasi dan rasa percaya diri.',
    tone: 'green',
    icon: Lightbulb,
    src: `${import.meta.env.BASE_URL}images/Grow.jpg`,
    alt: 'Anak berkostum pahlawan bermain dengan pesawat dari kardus.',
    width: 564,
    height: 1002,
  },
  {
    title: 'Belajar Bersama',
    detail: 'Membangun interaksi sosial dan komunikasi.',
    tone: 'blue',
    icon: Users,
    src: `${import.meta.env.BASE_URL}images/father-son-sharing-music-skills-1920.png`,
    alt: 'Ilustrasi seorang guru membacakan buku kepada sekelompok anak.',
    width: 622,
    height: 492,
  },
]

function WhySection() {
  return (
    <section className='why-section section-pad' aria-labelledby='why-title'>
      <div className='container'>
        <div className='section-heading section-heading--center why-heading'>
          <h2 id='why-title'>
            <span className='why-title-line1'>
              <span className='why-title-blue'>Kenapa</span>
              <img className='why-title-logo' src={`${import.meta.env.BASE_URL}images/Text%20STLH.png`} alt='Smart Tree Learning House' />
            </span>
            <span className='why-title-line'>
              <span className='why-title-green'>Tepat untuk</span> <span className='why-title-coral'>Anak?</span>
            </span>
          </h2>
          <span className='why-underline' aria-hidden='true' />
        </div>
        <div className='why-grid'>
          {moments.map((moment, index) => {
            const Icon = moment.icon
            return (
              <article className={`why-card why-card--${moment.tone}`} key={moment.title}>
                <figure className='why-photo photo-frame' data-slot={`why-${index + 1}`} data-alt={moment.alt}>
                  <img src={moment.src} width={moment.width} height={moment.height} alt={moment.alt} loading='lazy' />
                </figure>
                <div className='why-card-copy'>
                  <h3 className='why-pill'>{moment.title}</h3>
                  <p>{moment.detail}</p>
                  <span className='why-icon' aria-hidden='true'>
                    <Icon size={24} strokeWidth={2.2} />
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhySection
