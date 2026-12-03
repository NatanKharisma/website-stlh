import { motion } from "motion/react";

type AgeProgramsSectionProps = {
  onTrial: () => void;
};

const programs = [
  {
    name: "Discoverers",
    age: "Usia 2-3 tahun",
    desc: "Langkah awal si kecil mengenal kosakata dasar bahasa Inggris, berinteraksi, dan mengenal diri lewat metode learn through play.",
    image: "picture 1.png",
    tone: "purple",
  },
  {
    name: "Adventurers",
    age: "Usia 4-5 tahun",
    desc: "Kelas komunikatif untuk memberikan anak lebih aktif bercakap tentang lingkungan sekitar, keluarga, aktivitas dan hal favorit.",
    image: "picture 2.png",
    tone: "orange",
  },
  {
    name: "Pathfinders",
    age: "Usia 6-7 tahun",
    desc: "Petualangan interaktif yang mengajak anak aktif mendeskripsikan benda, posisi objek, hingga mengekspresikan imajinasi mereka.",
    image: "picture 3.png",
    tone: "purple",
  },
  {
    name: "Voyagers",
    age: "Usia 8-9 tahun",
    desc: "Fokus melatih anak berkomunikasi secara terstruktur saat menceritakan waktu, jadwal harian, serta rangkaian rutinitas secara kronologis.",
    image: "picture 4.png",
    tone: "orange",
  },
  {
    name: "Navigators",
    age: "Usia 10-13 tahun",
    desc: "Fokus melatih remaja berpikir kritis dalam mengutarakan opini, menceritakan pengalaman masa lalu, dan membahas berbagai topik sosial.",
    image: "picture 5.png",
    tone: "purple",
  },
];

function AgeProgramsSection({ onTrial }: AgeProgramsSectionProps) {
  return (
    <section className="programs section-pad" id="program" aria-labelledby="program-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <h2 id="program-title">Program Kursus Bahasa Inggris Anak Sesuai Usia</h2>
        </div>
        <div className="program-grid">
          {programs.map(({ name, age, desc, image, tone }) => (
            <article className={`program-card program-card--${tone}`} key={name}>
              <div className="program-image" aria-hidden="true">
                <img src={`${import.meta.env.BASE_URL}images/Kursus/${image}`} alt="" loading="lazy" />
              </div>
              <h3>{name}</h3>
              <p className="program-age">({age})</p>
              <div className="program-divider" aria-hidden="true" />
              <p className="program-copy">{desc}</p>
              <motion.button className="program-link" type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} onClick={onTrial}>
                Pilih Program
              </motion.button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AgeProgramsSection;
