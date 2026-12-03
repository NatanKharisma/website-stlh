import { ArrowLeft, ArrowRight, Award, BookOpenCheck, HeartHandshake } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const profiles = [
  { icon: Award, title: "Pengajar tersertifikasi", focus: "Bahasa anak" },
  { icon: HeartHandshake, title: "Pendamping belajar", focus: "Ruang aman" },
  { icon: BookOpenCheck, title: "Fokus usia anak", focus: "Program sesuai usia" },
];

function TeachersSection() {
  const [active, setActive] = useState(0);
  const visibleProfiles = profiles.map((_, index) => profiles[(active + index) % profiles.length]);

  function move(direction: number) {
    setActive((current) => (current + direction + profiles.length) % profiles.length);
  }

  return (
    <section className="teachers-section" aria-labelledby="teachers-title">
      <div className="teachers-spark teachers-spark--one" aria-hidden="true">
        ✦
      </div>
      <div className="teachers-spark teachers-spark--two" aria-hidden="true">
        ✦
      </div>
      <div className="container">
        <div className="section-heading section-heading--center section-heading--light">
          <h2 id="teachers-title">Pengajar Tersertifikasi</h2>
          <p>Profil pengajar akan dilengkapi.</p>
        </div>
        <div className="teacher-carousel">
          <button className="carousel-arrow" type="button" aria-label="Profil sebelumnya" onClick={() => move(-1)}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <div className="teacher-card-wrap" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="teacher-card-row"
                key={active}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.2 }}
              >
                {visibleProfiles.map(({ icon: Icon, title, focus }) => (
                  <article className="teacher-card" key={title}>
                    <div className="teacher-badge">
                      <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h3>{title}</h3>
                    <p className="teacher-focus">{focus}</p>
                    <p className="teacher-detail">Nama pengajar belum tersedia.</p>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          <button className="carousel-arrow" type="button" aria-label="Profil berikutnya" onClick={() => move(1)}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="carousel-dots" aria-label={`Profil ${active + 1} dari ${profiles.length}`}>
          {profiles.map((item, index) => (
            <button
              type="button"
              key={item.title}
              className={`carousel-dot${index === active ? " is-active" : ""}`}
              aria-label={`Tampilkan ${item.title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
      <svg className="teachers-wave" viewBox="0 0 1440 85" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 39C145 70 241 44 352 57C521 76 669 83 822 58C1013 26 1102 52 1234 66C1326 76 1399 61 1440 45V85H0Z" />
      </svg>
    </section>
  );
}

export default TeachersSection;
