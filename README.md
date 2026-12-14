# Olapply Software Engineering Intern Assessment

This repository contains one answer from each technical section, plus the required reflection. The solutions use JavaScript and focus on correctness, readable code, and explaining tradeoffs.

## Answers

- Section A, Question 1: [Remove duplicate job listings](answers/section-a/README.md)
- Section B, Question 2: [Enforce a daily application limit](answers/section-b/README.md)
- Section C, Question 1: [React job list](answers/section-c/README.md)
- Section D, Question 2: [Handling failures across application batches](answers/section-d/README.md)
- Section E: [Reflection](answers/section-e/README.md)

Each folder has its own README. The coding answers include the requested “Your thought process” section. Section D asks for a written design, so its README explains the approach and tradeoffs.

## AI use

I worked on this assessment alongside Codex, which helped choose the questions and draft parts of the code and explanations. See [AI_USAGE.md](AI_USAGE.md) for the disclosure.

## Running the examples

The Section A function and Section B database-backed function use Node.js ES modules. The React component in Section C is intended for a React application and accepts an optional `fetchJobs` function for integration with a mock API. Section B expects a PostgreSQL-compatible database client that supports parameterized queries and transactions.

Run the available unit checks with `node --test`. These cover Sections A and B using Node's built-in test runner.
