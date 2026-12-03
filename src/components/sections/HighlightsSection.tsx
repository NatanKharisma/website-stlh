import { BookOpen, Headphones, MessageCircle, Pencil } from "lucide-react";

const highlights = [
  { icon: MessageCircle, title: "Percakapan", detail: "Mulai berani bicara" },
  { icon: BookOpen, title: "Belajar aktif", detail: "Materi dekat dengan anak" },
  { icon: Pencil, title: "Aktivitas kreatif", detail: "Belajar sambil mencoba" },
  { icon: Headphones, title: "Kelas online", detail: "Belajar dari rumah" },
];

function HighlightsSection() {
  return (
    <section className="highlights" aria-label="Sorotan kelas">
      <div className="container">
        <div className="highlights-card">
          {highlights.map(({ icon: Icon, title, detail }, index) => (
            <article className="highlight-item" key={title} data-order={index}>
              <span className="highlight-icon">
                <Icon size={34} strokeWidth={2} aria-hidden="true" />
              </span>
              <h2>{title}</h2>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HighlightsSection;
