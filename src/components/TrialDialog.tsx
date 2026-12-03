import { X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import ModalShell from "./ModalShell";

type TrialDialogProps = {
  open: boolean;
  onClose: () => void;
};

function TrialDialog({ open, onClose }: TrialDialogProps) {
  const form = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState("");

  function submitTrial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const currentForm = form.current;
    if (!currentForm) return;
    if (!currentForm.checkValidity()) {
      currentForm.reportValidity();
      return;
    }
    setMessage("Formulir belum terkirim karena pendaftaran belum tersambung.");
  }

  return (
    <ModalShell open={open} label="Form kelas percobaan" onClose={onClose}>
      <div className="modal-heading">
        <div>
          <h2 id="trial-title">Coba kelas di Smart Tree Learning House</h2>
          <p>Isi detail ini untuk melihat formulir pendaftaran.</p>
        </div>
        <button className="icon-button" type="button" aria-label="Tutup formulir" onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <form ref={form} className="trial-form" onSubmit={submitTrial}>
        <label>
          Nama orang tua
          <input name="parentName" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Usia anak
          <input name="childAge" type="number" min={2} max={13} step={1} required />
        </label>
        <p className="form-message" aria-live="polite">
          {message}
        </p>
        <motion.button className="button button--orange button--wide" type="submit" whileTap={{ scale: 0.98 }}>
          Lihat kelas percobaan
        </motion.button>
      </form>
    </ModalShell>
  );
}

export default TrialDialog;
