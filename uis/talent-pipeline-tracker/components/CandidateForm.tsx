"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { DEFAULT_POSITION } from "@/lib/labels";
import { errorMessage } from "@/services/tracker";
import type { Candidate, CandidateInput } from "@/types/candidate";
import { ErrorMessage, SuccessMessage } from "./Feedback";

// El formulario guarda todo como texto; lo convertimos a CandidateInput al enviar
type FormValues = Record<keyof CandidateInput, string>;
type FormErrors = Partial<Record<keyof CandidateInput, string>>;

interface Props {
  initial?: Candidate;
  submitLabel: string;
  successText: string;
  onSubmit: (input: CandidateInput) => Promise<Candidate>;
}

function toValues(c?: Candidate): FormValues {
  return {
    full_name: c?.full_name ?? "",
    email: c?.email ?? "",
    phone: c?.phone ?? "",
    position: c?.position ?? DEFAULT_POSITION,
    experience_years: c ? String(c.experience_years) : "",
    linkedin_url: c?.linkedin_url ?? "",
    cv_url: c?.cv_url ?? "",
  };
}

// Validación antes de enviar: los mismos campos que exige RecordCreate en la API
function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!v.full_name.trim()) errors.full_name = "El nombre es obligatorio.";
  if (!v.email.trim()) errors.email = "El email es obligatorio.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "El email no tiene un formato válido.";
  if (!v.phone.trim()) errors.phone = "El teléfono es obligatorio.";
  if (!v.position.trim()) errors.position = "El puesto es obligatorio.";
  if (v.experience_years === "") errors.experience_years = "Indica los años de experiencia.";
  else if (Number(v.experience_years) < 0) errors.experience_years = "No puede ser negativo.";
  for (const key of ["linkedin_url", "cv_url"] as const) {
    if (v[key] && !/^https?:\/\//.test(v[key])) errors[key] = "Debe empezar por http:// o https://";
  }
  return errors;
}

export default function CandidateForm({ initial, submitLabel, successText, onSubmit }: Props) {
  const [values, setValues] = useState<FormValues>(() => toValues(initial));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [saved, setSaved] = useState<Candidate | null>(null);

  function handleChange(field: keyof CandidateInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setApiError(null);
    setSaved(null);

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // no se envía nada si hay errores

    setSubmitting(true);
    try {
      const result = await onSubmit({
        full_name: values.full_name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        position: values.position.trim(),
        experience_years: Number(values.experience_years),
        linkedin_url: values.linkedin_url.trim() || null, // vacío → null, como espera la API
        cv_url: values.cv_url.trim() || null,
      });
      setSaved(result);
      if (!initial) setValues(toValues()); // en el alta, dejamos el formulario listo para otro
    } catch (err) {
      setApiError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  const input = (field: keyof CandidateInput, label: string, type = "text", required = true) => (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-slate-600">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      <input
        type={type}
        value={values[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        min={type === "number" ? 0 : undefined}
        step={type === "number" ? "0.5" : undefined}
        aria-invalid={Boolean(errors[field])}
        className={`rounded-md border px-3 py-2 ${errors[field] ? "border-red-400" : "border-slate-300"}`}
      />
      {errors[field] && <span className="text-xs text-red-600">{errors[field]}</span>}
    </label>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {input("full_name", "Nombre completo")}
        {input("email", "Email", "email")}
        {input("phone", "Teléfono", "tel")}
        {input("position", "Puesto")}
        {input("experience_years", "Años de experiencia", "number")}
        {input("linkedin_url", "LinkedIn (URL)", "url", false)}
        {input("cv_url", "Enlace al CV", "url", false)}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {submitting ? "Guardando…" : submitLabel}
      </button>

      {apiError && <ErrorMessage message={apiError} />}
      {saved && (
        <div className="space-y-2">
          <SuccessMessage message={successText} />
          <Link href={`/candidates/${saved.id}`} className="text-sm text-blue-700 hover:underline">
            Ver la ficha de {saved.full_name} →
          </Link>
        </div>
      )}
    </form>
  );
}
