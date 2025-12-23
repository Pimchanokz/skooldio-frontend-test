import { useEffect, useState } from 'react';
import { fetchPrograms } from '../api/programs.api';
import { mapProgram } from '../mappers/program.mapper';

export function usePrograms(url) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchPrograms(url);
        setPrograms(data.map(mapProgram));
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [url]);

  return { programs, loading, error };
}