// Tipos de los datos que entrega la API del tracker (spec OpenAPI /tracker/api/v1)

export const CANDIDATE_STATUSES = ["received", "in_progress", "selected", "discarded"] as const;
export type CandidateStatus = (typeof CANDIDATE_STATUSES)[number];

export const CANDIDATE_STAGES = [
  "pending",
  "review",
  "personal_interview",
  "technical_interview",
  "offer_presented",
] as const;
export type CandidateStage = (typeof CANDIDATE_STAGES)[number];

// RecordOut: lo que devuelve la API para cada candidatura
export interface Candidate {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  linkedin_url: string | null;
  cv_url: string | null;
  experience_years: number;
  status: CandidateStatus;
  stage: CandidateStage;
  applied_at: string;
  updated_at: string;
  notes_count: number;
}

// RecordCreate: lo que se envía en POST /records y PUT /records/:id
export interface CandidateInput {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url: string | null;
  cv_url: string | null;
}

// RecordPatch: cambio parcial de estado y/o etapa
export interface CandidatePatch {
  status?: CandidateStatus;
  stage?: CandidateStage;
}

// Nota interna de una candidatura
export interface Note {
  id: string;
  content: string;
  created_at?: string;
}

// Filtros del listado (viven en la URL como query params)
export interface CandidateFilters {
  status: string;
  stage: string;
  search: string;
}
