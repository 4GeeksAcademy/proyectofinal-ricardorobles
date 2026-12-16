import type {
  Candidate,
  CandidateFilters,
  CandidateInput,
  CandidatePatch,
  Note,
} from "@/types/candidate";

// Toda la comunicación con la API vive aquí: los componentes no saben de URLs ni de fetch
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://playground.4geeks.com/tracker/api/v1";

// Error con un mensaje ya listo para mostrar al equipo de People
export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

// FastAPI responde 422 con { detail: [{ loc, msg }] }: lo convertimos en texto legible
async function readError(res: Response): Promise<string> {
  if (res.status === 404) return "No se encontró la candidatura.";
  try {
    const body = await res.json();
    if (Array.isArray(body?.detail)) {
      const fields = body.detail.map((d: { loc?: unknown[] }) => d.loc?.at(-1)).filter(Boolean);
      return `Datos no válidos en: ${fields.join(", ")}.`;
    }
    if (typeof body?.detail === "string") return body.detail;
  } catch {
    // la respuesta no traía JSON
  }
  if (res.status >= 500) return "El servidor tuvo un problema. Intenta de nuevo en unos minutos.";
  return `La operación falló (error ${res.status}).`;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: options.body ? { "Content-Type": "application/json" } : undefined,
    });
  } catch {
    throw new ApiError("No hay conexión con el servidor. Revisa tu internet.", 0);
  }

  // fetch no lanza error con 4xx/5xx: lo revisamos nosotros
  if (!res.ok) throw new ApiError(await readError(res), res.status);
  if (res.status === 204) return undefined as T; // DELETE no trae cuerpo
  return res.json() as Promise<T>;
}

// La spec no documenta la forma de los listados: aceptamos un array directo
// o un objeto que lo envuelva (ej. { records: [...] } o { items: [...] })
function toArray<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object") {
    const list = Object.values(data).find(Array.isArray);
    if (list) return list as T[];
  }
  return [];
}

export function errorMessage(err: unknown): string {
  return err instanceof ApiError ? err.message : "Ocurrió un error inesperado.";
}

// ---------- Candidaturas ----------

export async function getCandidates(filters: CandidateFilters): Promise<Candidate[]> {
  const params = new URLSearchParams({ limit: "200" });
  if (filters.status) params.set("status", filters.status);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.search) params.set("search", filters.search);
  const data = await request<unknown>(`/records?${params}`);
  return toArray<Candidate>(data);
}

export function getCandidate(id: string) {
  return request<Candidate>(`/records/${id}`);
}

export function createCandidate(input: CandidateInput) {
  return request<Candidate>("/records", { method: "POST", body: JSON.stringify(input) });
}

export function updateCandidate(id: string, input: CandidateInput) {
  return request<Candidate>(`/records/${id}`, { method: "PUT", body: JSON.stringify(input) });
}

export function patchCandidate(id: string, patch: CandidatePatch) {
  return request<Candidate>(`/records/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
}

// ---------- Notas ----------

export async function getNotes(id: string): Promise<Note[]> {
  const data = await request<unknown>(`/records/${id}/notes`);
  return toArray<Note>(data);
}

export function addNote(id: string, content: string) {
  return request<Note>(`/records/${id}/notes`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

export function deleteNote(id: string, noteId: string) {
  return request<void>(`/records/${id}/notes/${noteId}`, { method: "DELETE" });
}
