import { Brain, GraduationCap, Heart, Rocket, Trophy } from "lucide-react";

const advantages = [
  { icon: Brain, tone: "blue", title: "Fokus untuk Anak", text: "Materi dirancang khusus untuk usia dini." },
  { icon: Rocket, tone: "green", title: "Aktivitas Menyenangkan", text: "Belajar sambil bermain dengan metode interaktif." },
  { icon: GraduationCap, tone: "orange", title: "Mengembangkan Potensi", text: "Menumbuhkan kemampuan kognitif dan sosial." },
  { icon: Heart, tone: "coral", title: "Pembelajaran Berbasis Cinta", text: "Membangun karakter positif sejak dini." },
  { icon: Trophy, tone: "lime", title: "Hasil Terukur", text: "Perkembangan anak terpantau dengan jelas." },
];

function AdvantagesSection() {
  return (
    <section className="advantages section-pad" id="keunggulan" aria-labelledby="advantages-title">
      <div className="container">
        <div className="section-heading section-heading--center advantages-heading">
          <h2 id="advantages-title">
            <span className="adv-title-blue">Keunggulan</span> <span className="adv-title-green">yang terasa di</span>{" "}
            <span className="adv-title-coral">kelas</span>
          </h2>
          <span className="adv-underline" aria-hidden="true" />
        </div>
        <div className="advantages-grid">
          {advantages.map(({ icon: Icon, tone, title, text }) => (
            <article className={`advantage-card advantage-card--${tone}`} key={title}>
              <span className="advantage-badge" aria-hidden="true">
                <Icon className="advantage-icon" size={44} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="advantage-bar" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
      <div className="lavender-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 140" preserveAspectRatio="none">
          <path d="M0 15C205 78 352 40 548 75C766 115 943 119 1105 66C1236 23 1347 34 1440 4V140H0Z" />
        </svg>
      </div>
    </section>
  );
}

export default AdvantagesSection;
