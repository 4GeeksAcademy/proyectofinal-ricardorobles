"use client";

import { useEffect, useState } from "react";
import { addNote, deleteNote, errorMessage, getNotes } from "@/services/tracker";
import type { Note } from "@/types/candidate";

// Notas internas de una candidatura (solo se usan en el detalle)
export function useNotes(candidateId: string) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getNotes(candidateId);
        if (!ignore) setNotes(data);
      } catch (err) {
        if (!ignore) setError(errorMessage(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [candidateId]);

  // Tras crear una nota volvemos a pedir la lista: así mostramos exactamente lo que guardó la API
  async function add(content: string) {
    await addNote(candidateId, content);
    setNotes(await getNotes(candidateId));
  }

  // Tras borrar, la quitamos del estado local sin volver a pedir nada
  async function remove(noteId: string) {
    await deleteNote(candidateId, noteId);
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  }

  return { notes, loading, error, add, remove };
}
