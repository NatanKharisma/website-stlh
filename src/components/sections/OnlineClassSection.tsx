import { ArrowRight, Check, MonitorPlay, UsersRound } from "lucide-react";
import { motion } from "motion/react";

type OnlineClassSectionProps = {
  onTrial: () => void;
};

const points = ["Aktivitas bahasa Inggris", "Belajar melalui interaksi", "Pilihan kelas online"];

function OnlineClassSection({ onTrial }: OnlineClassSectionProps) {
  return (
    <section className="online-section section-pad" id="online" aria-labelledby="online-title">
      <div className="container">
        <p className="online-lead">Gak Bisa Datang ke Lokasi?</p>
        <div className="online-card">
          <div className="online-copy">
            <h2 id="online-title">
              Kelas online <span className="online-brand-smart">Smart</span> <span className="online-brand-tree">Tree</span> <span className="online-brand-house">Learning House</span>
            </h2>
            <p>Temani anak belajar bahasa dari rumah dengan aktivitas yang mengajak mereka ikut serta.</p>
            <ul className="online-points">
              {points.map((point) => (
                <li key={point}>
                  <Check size={16} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <motion.button className="button button--light" type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={onTrial}>
              Tanya kelas online <ArrowRight size={16} aria-hidden="true" />
            </motion.button>
          </div>
          <figure
            className="online-photo photo-frame"
            data-slot="online-class"
            data-alt="Orang tua dan anak bersama, ganti dengan foto kelas online Smart Tree Learning House"
            data-photo-credit="Shixart1985, CC BY 2.0"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/Kelas%20Online%20Smart%20Tree.png`}
              width="1254"
              height="1254"
              alt="Orang tua berjalan sambil menggendong anak di alam terbuka"
              loading="lazy"
            />
            <span className="online-photo-mark" data-keep aria-hidden="true">
              <MonitorPlay size={22} />
              <UsersRound size={18} />
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default OnlineClassSection;
