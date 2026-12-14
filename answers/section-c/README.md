# Section C - Question 1: React Job List

See [`JobsList.jsx`](JobsList.jsx).

The component fetches jobs from `/api/jobs` by default. A caller can pass `fetchJobs(signal)` to connect it to a mock API. The function should resolve to an array of jobs with `id` and `title` properties. The UI has loading, error, empty-list, and no-search-results states; the search filters job titles without another network request.

## Your thought process

I separated fetching from filtering. The component fetches once when it mounts, then derives the visible jobs from the fetched array and current search text. That keeps typing responsive and avoids sending a request for every keypress. I used an abort signal and a cleanup flag so an obsolete request does not update state after the component unmounts or the fetch function changes.

I render distinct messages for a failed request, a successful response with no jobs, and a search with no matches. The search is case-insensitive and ignores spaces at the beginning and end. I also check that the API returns an array and show a useful error otherwise. This component assumes each job has a unique `id` and a string `title`; it does not add pagination, sorting, retry controls, or detailed job cards. With more time, I would add stronger runtime validation and test the UI with the team's chosen React testing tools.
