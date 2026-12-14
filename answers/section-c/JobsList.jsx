import { useEffect, useMemo, useState } from 'react';

async function fetchJobsFromApi(signal) {
  const response = await fetch('/api/jobs', { signal });
  if (!response.ok) {
    throw new Error(`Could not load jobs (HTTP ${response.status}).`);
  }
  return response.json();
}

export default function JobsList({ fetchJobs = fetchJobsFromApi }) {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let isCurrent = true;

    async function loadJobs() {
      setLoading(true);
      setError('');

      try {
        const result = await fetchJobs(controller.signal);
        if (!Array.isArray(result)) {
          throw new TypeError('The jobs response must be an array.');
        }
        if (isCurrent) setJobs(result);
      } catch (err) {
        if (isCurrent && (!err || err.name !== 'AbortError')) {
          setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    }

    loadJobs();
    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [fetchJobs]);

  const visibleJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return jobs;
    return jobs.filter((job) => job.title.toLowerCase().includes(query));
  }, [jobs, search]);

  if (loading) return <p role="status">Loading jobs…</p>;
  if (error) return <p role="alert">Unable to load jobs: {error}</p>;
  if (jobs.length === 0) return <p>No jobs are available right now.</p>;

  return (
    <section aria-labelledby="jobs-heading">
      <h2 id="jobs-heading">Jobs</h2>
      <label htmlFor="job-search">Search by title</label>
      <input
        id="job-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="e.g. Frontend Engineer"
      />

      {visibleJobs.length === 0 ? (
        <p>No jobs match your search.</p>
      ) : (
        <ul>
          {visibleJobs.map((job) => (
            <li key={job.id}>{job.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
