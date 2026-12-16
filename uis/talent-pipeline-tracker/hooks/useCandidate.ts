"use client";

import { useEffect, useState } from "react";
import { errorMessage, getCandidate } from "@/services/tracker";
import type { Candidate } from "@/types/candidate";

// Una candidatura por id. Devuelve setCandidate para reflejar un PATCH/PUT sin recargar
export function useCandidate(id: string) {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCandidate(id);
        if (!ignore) setCandidate(data);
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
  }, [id]);

  return { candidate, setCandidate, loading, error };
}
