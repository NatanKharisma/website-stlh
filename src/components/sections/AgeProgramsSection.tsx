import { ArrowUpRight, Compass, Feather, Map, Rocket, Telescope } from "lucide-react";
import { motion } from "motion/react";

type AgeProgramsSectionProps = {
  onTrial: () => void;
};

const programs = [
  { icon: Telescope, name: "Discoverers", age: "Usia dikonfirmasi", tone: "lilac" },
  { icon: Rocket, name: "Adventurers", age: "Usia dikonfirmasi", tone: "orange" },
  { icon: Feather, name: "PathFinders", age: "Usia dikonfirmasi", tone: "yellow" },
  { icon: Map, name: "Voyagers", age: "Usia dikonfirmasi", tone: "pink" },
  { icon: Compass, name: "Navigators", age: "Usia dikonfirmasi", tone: "blue" },
];

function AgeProgramsSection({ onTrial }: AgeProgramsSectionProps) {
  return (
    <section className="programs section-pad" id="program" aria-labelledby="program-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <h2 id="program-title">Program Bahasa sesuai usia</h2>
        </div>
        <div className="program-grid">
          {programs.map(({ icon: Icon, name, age, tone }, index) => (
            <article className="program-card" key={name}>
              <div className={`program-badge program-badge--${tone}`}>
                <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3>{name}</h3>
              <p className="program-age">{age}</p>
              <p className="program-copy">Belajar lewat aktivitas.</p>
              <motion.button
                className={`program-link${index === 1 ? " program-link--orange" : ""}`}
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={onTrial}
              >
                Lihat program <ArrowUpRight size={14} aria-hidden="true" />
              </motion.button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AgeProgramsSection;
