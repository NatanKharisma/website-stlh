import { BookOpen, Headphones, MessageCircle, Pencil } from "lucide-react";
import { cn } from "../../lib/utils";

const highlights = [
  { icon: MessageCircle, tone: "blue", title: "Percakapan", detail: "Mulai berani bicara" },
  { icon: BookOpen, tone: "green", title: "Belajar aktif", detail: "Materi dekat dengan anak" },
  { icon: Pencil, tone: "coral", title: "Aktivitas kreatif", detail: "Belajar sambil mencoba" },
  { icon: Headphones, tone: "yellow", title: "Kelas online", detail: "Belajar dari rumah" },
];

function HighlightsSection() {
  return (
    <section className="highlights" aria-label="Sorotan kelas">
      <div className="container">
        <div className="highlights-card">
          {highlights.map(({ icon: Icon, tone, title, detail }, index) => (
            <article className={cn("highlight-item", `highlight-item--${tone}`)} key={title} data-order={index}>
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
