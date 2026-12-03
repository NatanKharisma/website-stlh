import { Play, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import ModalShell from "../ModalShell";

const activities = [
  {
    title: "Aktivitas kreatif",
    alt: "Tangan anak menggambar di tablet",
    src: `${import.meta.env.BASE_URL}images/Super.jpeg`,
    width: 5718,
    height: 3804,
  },
  {
    title: "Bermain bersama",
    alt: "Dua anak bermain di ruang terbuka",
    src: `${import.meta.env.BASE_URL}images/Social%20media%20designe.jpeg`,
    width: 8192,
    height: 5464,
  },
  {
    title: "Waktu untuk berimajinasi",
    alt: "Anak memegang layang-layang di luar",
    src: `${import.meta.env.BASE_URL}images/Grow.jpg`,
    width: 3093,
    height: 2325,
  },
];

function GallerySection() {
  const [active, setActive] = useState<(typeof activities)[number] | null>(null);

  return (
    <section className="gallery-section section-pad" id="galeri" aria-labelledby="gallery-title">
      <div className="gallery-leaves gallery-leaves--left" aria-hidden="true">
        ✦
      </div>
      <div className="gallery-leaves gallery-leaves--right" aria-hidden="true">
        ✦
      </div>
      <div className="container">
        <div className="section-heading section-heading--center">
          <h2 id="gallery-title">
            Keseruan belajar di <span className="gallery-brand"><span className="gallery-brand-smart">Smart</span> <span className="gallery-brand-tree">Tree</span> <span className="gallery-brand-house">Learning House</span></span>
          </h2>
          <p>Momen aktivitas anak, dikurasi untuk menggambarkan suasana belajar.</p>
        </div>
        <div className="video-grid">
          {activities.map((activity, index) => (
            <article className="video-card" key={activity.title}>
              <figure className="video-poster photo-frame" data-slot={`video-${index + 1}`} data-alt={activity.alt}>
                <img src={activity.src} width={activity.width} height={activity.height} alt={activity.alt} loading="lazy" />
                <motion.button
                  className="play-button"
                  data-keep
                  type="button"
                  aria-label={`Buka cuplikan: ${activity.title}`}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActive(activity)}
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </motion.button>
              </figure>
              <h3>{activity.title}</h3>
            </article>
          ))}
        </div>
        <div className="gallery-rail" aria-label="Foto kegiatan">
          {activities.map((activity, index) => (
            <figure className="gallery-thumb photo-frame" key={activity.title} data-slot={`gallery-${index + 1}`}>
              <img src={activity.src} width={activity.width} height={activity.height} alt={activity.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <ModalShell open={active !== null} label={active?.title ?? "Cuplikan kegiatan"} onClose={() => setActive(null)}>
        {active && (
          <div className="video-modal-content">
            <div className="modal-heading">
              <h2>{active.title}</h2>
              <button className="icon-button" type="button" aria-label="Tutup cuplikan" onClick={() => setActive(null)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <p>Video kegiatan belum tersedia untuk diputar. Foto ini adalah contoh visual, bukan rekaman kelas Smart Tree Learning House.</p>
          </div>
        )}
      </ModalShell>
    </section>
  );
}

export default GallerySection;
