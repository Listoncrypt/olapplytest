function normalize(value) {
  if (typeof value !== 'string') {
    throw new TypeError('Each job must have a string title and company.');
  }

  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}

// Keep the first match.
export function removeDuplicateJobs(jobs) {
  if (!Array.isArray(jobs)) {
    throw new TypeError('jobs must be an array.');
  }

  const seen = new Set();
  const uniqueJobs = [];

  for (const job of jobs) {
    if (job === null || typeof job !== 'object') {
      throw new TypeError('Each job must be an object.');
    }

    const title = normalize(job.title);
    const company = normalize(job.company);
    const key = JSON.stringify([title, company]);

    if (!seen.has(key)) {
      seen.add(key);
      uniqueJobs.push(job);
    }
  }

  return uniqueJobs;
}
