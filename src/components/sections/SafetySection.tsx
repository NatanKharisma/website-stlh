const classMoments = [
  {
    title: "Ruang belajar ramah anak",
    copy: "Kegiatan belajar dirancang agar anak merasa nyaman untuk ikut mencoba.",
    src: `${import.meta.env.BASE_URL}images/Social%20media%20designe.jpeg`,
    alt: "Dua anak bermain bersama di luar ruangan",
    width: 8192,
    height: 5464,
  },
  {
    title: "Belajar dengan rasa aman",
    copy: "Setiap anak mendapat ruang untuk bertanya, bergerak, dan bereksplorasi.",
    src: `${import.meta.env.BASE_URL}images/Super.jpeg`,
    alt: "Orang tua berjalan sambil menggendong anak di padang rumput",
    width: 4024,
    height: 6048,
  },
];

function SafetySection() {
  return (
    <section className="safety-section" aria-labelledby="safety-title">
      <div className="safety-wave safety-wave--left" aria-hidden="true">
        <svg viewBox="0 0 340 190">
          <path d="M0 30C93 10 151 35 179 78C211 127 262 134 340 93V190H0Z" />
          <path className="wave-line" d="M0 74C80 50 147 73 175 114C206 158 258 169 340 130" />
        </svg>
      </div>
      <div className="container safety-layout">
        <div className="safety-copy">
          <h2 id="safety-title">
            Clean, Safe &amp;
            <span>Kids-Friendly</span>
          </h2>
          <p>Lingkungan belajar yang memberi ruang untuk tumbuh, bergerak, dan bertanya.</p>
          <div className="safety-doodle" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="safety-moments">
          {classMoments.map((moment, index) => (
            <article className="safety-card" key={moment.title}>
              <figure className="safety-photo photo-frame" data-slot={`safety-${index + 1}`} data-alt={moment.alt}>
                <img src={moment.src} width={moment.width} height={moment.height} alt={moment.alt} loading="lazy" />
              </figure>
              <div>
                <h3>{moment.title}</h3>
                <p>{moment.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="safety-wave safety-wave--right" aria-hidden="true">
        <svg viewBox="0 0 250 120">
          <path d="M0 120C49 47 95 33 151 54C192 69 225 42 250 0V120Z" />
        </svg>
      </div>
    </section>
  );
}

export default SafetySection;
