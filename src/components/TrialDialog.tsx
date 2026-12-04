import { X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ModalShell from "./ModalShell";

type TrialDialogProps = {
  open: boolean;
  onClose: () => void;
};

const trialSchema = z.object({
  parentName: z.string().min(2, "Nama orang tua minimal 2 karakter"),
  email: z.string().email("Masukkan email yang valid"),
  childAge: z.coerce.number().min(2, "Usia minimal 2 tahun").max(13, "Usia maksimal 13 tahun"),
});

type TrialFormValues = z.infer<typeof trialSchema>;

function TrialDialog({ open, onClose }: TrialDialogProps) {
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TrialFormValues>({
    resolver: zodResolver(trialSchema) as any,
    defaultValues: {
      parentName: "",
      email: "",
      childAge: undefined,
    },
  });

  function onSubmit(data: TrialFormValues) {
    setMessage(
      `Terima kasih, ${data.parentName}! Formulir percobaan untuk anak berusia ${data.childAge} tahun telah kami terima. Kami akan segera menghubungi Anda melalui ${data.email}.`,
    );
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
      <form className="trial-form" onSubmit={handleSubmit(onSubmit)}>
        <label>
          Nama orang tua
          <input {...register("parentName")} type="text" autoComplete="name" placeholder="Masukkan nama Anda" />
          {errors.parentName && <span className="form-error">{errors.parentName.message}</span>}
        </label>
        <label>
          Email
          <input {...register("email")} type="email" autoComplete="email" placeholder="contoh@email.com" />
          {errors.email && <span className="form-error">{errors.email.message}</span>}
        </label>
        <label>
          Usia anak
          <input {...register("childAge")} type="number" min={2} max={13} step={1} placeholder="Usia anak" />
          {errors.childAge && <span className="form-error">{errors.childAge.message}</span>}
        </label>
        {message && (
          <p className="form-message success" aria-live="polite">
            {message}
          </p>
        )}
        <motion.button className="button button--orange button--wide" type="submit" whileTap={{ scale: 0.98 }}>
          Lihat kelas percobaan
        </motion.button>
      </form>
    </ModalShell>
  );
}

export default TrialDialog;
