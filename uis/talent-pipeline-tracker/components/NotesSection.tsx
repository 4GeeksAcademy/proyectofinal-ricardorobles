"use client";

import { useState, type FormEvent } from "react";
import { useNotes } from "@/hooks/useNotes";
import { formatDate } from "@/lib/labels";
import { errorMessage } from "@/services/tracker";
import { ErrorMessage, Loading, SuccessMessage } from "./Feedback";

// Notas internas: solo se renderizan aquí, dentro del detalle del candidato
export default function NotesSection({ candidateId }: { candidateId: string }) {
  const { notes, loading, error, add, remove } = useNotes(candidateId);
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!content.trim()) {
      setActionError("La nota no puede estar vacía.");
      return;
    }
    setSaving(true);
    setActionError(null);
    setSuccess(null);
    try {
      await add(content.trim());
      setContent("");
      setSuccess("Nota añadida.");
    } catch (err) {
      setActionError(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(noteId: string) {
    if (!window.confirm("¿Eliminar esta nota? No se puede deshacer.")) return;
    setActionError(null);
    setSuccess(null);
    try {
      await remove(noteId);
      setSuccess("Nota eliminada.");
    } catch (err) {
      setActionError(errorMessage(err));
    }
  }

  return (
    <section className="space-y-3 rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="font-semibold">Notas internas</h2>

      <form onSubmit={handleAdd} className="space-y-2">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          placeholder="Ej: Llamada de screening — inglés fluido, disponibilidad inmediata."
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {saving ? "Guardando…" : "Añadir nota"}
        </button>
      </form>

      {success && <SuccessMessage message={success} />}
      {actionError && <ErrorMessage message={actionError} />}

      {loading && <Loading text="Cargando notas…" />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && notes.length === 0 && (
        <p className="text-sm text-slate-500">Todavía no hay notas.</p>
      )}

      <ul className="space-y-2">
        {notes.map((note) => (
          <li key={note.id} className="flex items-start justify-between gap-3 rounded-md bg-slate-50 p-3 text-sm">
            <div>
              <p className="whitespace-pre-wrap">{note.content}</p>
              {note.created_at && (
                <span className="text-xs text-slate-500">{formatDate(note.created_at)}</span>
              )}
            </div>
            <button
              onClick={() => handleDelete(note.id)}
              className="shrink-0 text-xs text-red-600 hover:underline"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
