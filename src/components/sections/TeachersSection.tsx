import { ArrowLeft, ArrowRight, Award, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const profiles = [
  {
    name: "Ms. Viola",
    photo: "Ms%20Viola.jpeg",
    badge: "TEFL & TESOL Certified",
    detail:
      "Ms. Viola teaches children and adults through interactive, student-centered lessons focused on grammar, conversation, pronunciation, and real-life English, helping learners build confidence and communicate naturally.",
  },
  {
    name: "Mr. Fauzan",
    photo: "Mr%20Fauzan.jpeg",
    badge: "TEFL & TESOL Certified",
    detail:
      "Mr. Fauzan creates a supportive and interactive classroom where students feel comfortable expressing themselves. He encourages active participation through discussions, real-life communication, collaborative activities, and personalized feedback.",
  },
  {
    name: "Ms. Sherrin",
    photo: "Ms%20Sherrin.jpeg",
    badge: "TEFL & TESOL Certified",
    detail:
      "Ms. Sherrin believes learning should be enjoyable. She creates an engaging, supportive classroom where students feel comfortable participating, asking questions, learning at their own pace, and building confidence in English.",
  },
];

function TeachersSection() {
  const [active, setActive] = useState(0);
  const visibleProfiles = profiles.map((_, index) => profiles[(active + index) % profiles.length]);

  function move(direction: number) {
    setActive((current) => (current + direction + profiles.length) % profiles.length);
  }

  return (
    <section className="teachers-section" aria-labelledby="teachers-title">
      <div className="container">
        <div className="section-heading section-heading--center teachers-heading">
          <p className="teachers-eyebrow">MEET OUR TEAM</p>
          <h2 id="teachers-title">
            <span className="teachers-title-purple">Meet Our</span>{" "}
            <span className="teachers-title-blue">Teachers</span>
          </h2>
          <p className="teachers-subtitle">Learn and grow with our certified and experienced teachers</p>
        </div>

        <div className="teacher-carousel">
          <button className="carousel-arrow" type="button" aria-label="Profil sebelumnya" onClick={() => move(-1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <div className="teacher-card-wrap">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="teacher-card-row"
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
              >
                {visibleProfiles.map(({ name, photo, badge, detail }) => (
                  <article className="teacher-card" key={name}>
                    <div className="teacher-photo">
                      <img src={`${import.meta.env.BASE_URL}images/Teacher/${photo}`} alt={name} loading="lazy" />
                    </div>
                    <h3>{name}</h3>
                    <p className="teacher-focus">
                      <Award size={15} aria-hidden="true" />
                      {badge}
                    </p>
                    <div className="teacher-divider" aria-hidden="true">
                      <Star size={16} fill="currentColor" strokeWidth={0} />
                    </div>
                    <p className="teacher-detail">{detail}</p>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="carousel-arrow" type="button" aria-label="Profil berikutnya" onClick={() => move(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          Menampilkan {profiles[active].name}, profil {active + 1} dari {profiles.length}
        </p>

        <div className="carousel-dots" role="group" aria-label="Navigasi profil pengajar">
          {profiles.map((item, index) => (
            <button
              type="button"
              key={item.name}
              className={`carousel-dot${index === active ? " is-active" : ""}`}
              aria-label={`Tampilkan ${item.name}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeachersSection;
