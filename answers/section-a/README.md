# Section A - Question 1: Remove Duplicate Job Listings

See [`remove-duplicate-jobs.js`](remove-duplicate-jobs.js).

The function keeps the first listing for each normalized title and company pair. It trims leading and trailing whitespace, collapses repeated whitespace, and compares case-insensitively. The original job objects are returned unchanged.

## Your thought process

I used a `Set` to remember the title and company pairs already seen. This makes the function straightforward to read and avoids comparing every new job with all earlier jobs. Before building the key, I normalize the title and company so differences in capitalization and extra spaces do not make otherwise identical listings look unique. I keep the first matching job, preserving the input order.

The function rejects a non-array input and entries without string titles or companies. An empty array returns an empty array. If two listings have the same title and company but different IDs or locations, they count as duplicates because the prompt defines duplicates using only title and company. I did not remove punctuation or accents, since the brief does not ask for those to be ignored. With more time, I would confirm the expected treatment of Unicode normalization and whether the company name should be canonicalized using a known employer directory.
