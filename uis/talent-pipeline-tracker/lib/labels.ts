import type { CandidateStage, CandidateStatus } from "@/types/candidate";

// Etiquetas del CONTEXT de TrackFlow: los valores crudos de la API nunca se muestran en la UI
export const STATUS_LABELS: Record<CandidateStatus, string> = {
  received: "Recibida",
  in_progress: "En proceso",
  selected: "Seleccionada",
  discarded: "Descartada",
};

export const STAGE_LABELS: Record<CandidateStage, string> = {
  pending: "Pendiente de revisión",
  review: "En revisión",
  personal_interview: "Entrevista personal",
  technical_interview: "Entrevista técnica",
  offer_presented: "Oferta presentada",
};

// Colores por estado para leer el listado de un vistazo
export const STATUS_COLORS: Record<CandidateStatus, string> = {
  received: "bg-slate-100 text-slate-700",
  in_progress: "bg-blue-100 text-blue-700",
  selected: "bg-green-100 text-green-700",
  discarded: "bg-red-100 text-red-700",
};

// Si la API llegara a enviar un valor nuevo, mostramos un texto neutro en vez del valor crudo
export function statusLabel(value: string): string {
  return STATUS_LABELS[value as CandidateStatus] ?? "Sin estado";
}

export function stageLabel(value: string): string {
  return STAGE_LABELS[value as CandidateStage] ?? "Sin etapa";
}

export function formatDate(iso?: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

// Puesto del proceso de selección activo (contexto de TrackFlow)
export const DEFAULT_POSITION = "Asistente de Dirección";
