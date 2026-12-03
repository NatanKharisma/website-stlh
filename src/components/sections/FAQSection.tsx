import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "Anak usia berapa bisa mendaftar?",
    answer: "Rentang usia resmi belum diberikan dan perlu dikonfirmasi sebelum publikasi.",
  },
  {
    question: "Program apa tersedia?",
    answer:
      "Nama program yang ditampilkan adalah Discoverers, Adventurers, PathFinders, Voyagers, dan Navigators. Rentang usia tiap program perlu dikonfirmasi.",
  },
  {
    question: "Ada kelas online?",
    answer: "Ya, kelas online ditampilkan sebagai salah satu pilihan belajar di Smart Tree Learning House.",
  },
  {
    question: "Cara coba kelas gratis?",
    answer: "Gunakan tombol kelas percobaan untuk membuka formulir. Formulir pada versi ini belum terhubung ke layanan pendaftaran.",
  },
  {
    question: "Pengajar tersertifikasi?",
    answer: "Halaman ini mengikuti informasi pada brief. Nama dan detail sertifikasi pengajar belum disertakan.",
  },
  {
    question: "Lokasi cabang?",
    answer: "Daftar kota dan alamat cabang belum diberikan, jadi informasi lokasinya masih menunggu data resmi.",
  },
  {
    question: "Biaya kelas?",
    answer: "Informasi biaya belum tersedia pada materi yang diberikan.",
  },
  {
    question: "Jadwal kelas?",
    answer: "Jadwal kelas belum dicantumkan. Silakan tambahkan jadwal resmi sebelum halaman dipublikasikan.",
  },
  {
    question: "Perlu pengalaman bahasa Inggris?",
    answer: "Detail prasyarat tiap program belum diberikan. Rentang usia dan kebutuhan anak dapat dikonfirmasi kepada tim.",
  },
  {
    question: "Suasana kelas untuk anak?",
    answer: "Brief meminta suasana yang clean, safe, dan kids-friendly. Foto kelas asli dapat ditambahkan untuk memperlihatkan ruangnya.",
  },
];

function FAQSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <div className="section-heading section-heading--center">
          <h2 id="faq-title">
            Pertanyaan Seputar{" "}
            <span className="gallery-brand">
              <span className="gallery-brand-smart">Smart</span> <span className="gallery-brand-tree">Tree</span>{" "}
              <span className="gallery-brand-house">Learning House</span>
            </span>
          </h2>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => {
            const isOpen = active === index;
            const panelId = `faq-answer-${index + 1}`;
            return (
              <article className={`faq-item${isOpen ? " is-open" : ""}`} key={question}>
                <h3>
                  <button className="faq-trigger" type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setActive(isOpen ? null : index)}>
                    <span>{question}</span>
                    <motion.span className="faq-chevron" animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.18 }}>
                      <ChevronDown size={17} aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer"
                      id={panelId}
                      key="answer"
                      initial={{ opacity: 0, gridTemplateRows: "0fr" }}
                      animate={{ opacity: 1, gridTemplateRows: "1fr" }}
                      exit={{ opacity: 0, gridTemplateRows: "0fr" }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                    >
                      <div className="faq-answer-inner">
                        <p>{answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
