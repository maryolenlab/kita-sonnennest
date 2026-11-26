"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/Button";

const inputClass = "w-full min-w-0 min-h-12 rounded-2xl border border-[#263238]/15 bg-white px-4 py-3 placeholder:font-normal placeholder:text-gray-500 outline-none transition focus:border-[#6FAF7A] focus:ring-4 focus:ring-[#6FAF7A]/15";

export default function AnmeldungForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className="rounded-[28px] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
      <p className="mb-5 text-[#263238]/75">Demo-Formular. Bitte geben Sie nur Beispieldaten ein.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid min-w-0 gap-2 font-bold">Name<input placeholder="Vor- und Nachname" className={inputClass} required /></label>
        <label className="grid min-w-0 gap-2 font-bold">E-Mail<input placeholder="name@beispiel.de" className={inputClass} type="email" required /></label>
        <label className="grid min-w-0 gap-2 font-bold">Telefon<input placeholder="z. B. 0911 1234567" className={inputClass} type="tel" /></label>
        <label className="grid min-w-0 gap-2 font-bold">Alter des Kindes<input placeholder="z. B. 3 Jahre" className={inputClass} /></label>
        <label className="grid min-w-0 gap-2 font-bold md:col-span-2">Gewünschter Start<input placeholder="z. B. September 2027" className={inputClass} /></label>
        <label className="grid min-w-0 gap-2 font-bold md:col-span-2">Nachricht<textarea placeholder="Schreiben Sie hier Ihre Nachricht..." className={`${inputClass} min-h-36 resize-y`} /></label>
      </div>
      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button type="submit">
          Demo ausprobieren <Send aria-hidden="true" size={20} />
        </Button>
        {sent ? <p role="status" className="font-bold text-[#3F7B43]">Demo abgeschlossen. Es wurde nichts gesendet oder gespeichert.</p> : null}
      </div>
    </form>
  );
}
