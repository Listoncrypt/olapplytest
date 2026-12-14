# Section E - Reflection

## Which question was hardest, and why?

The daily application limit was the hardest for me because the check has to stay correct when several requests arrive at the same time. A simple counter in the server could allow more than 50 applications if two requests check the count before either one updates it. I used an atomic database operation so the limit is enforced where concurrent requests meet.

## What would you do differently with one more day?

I would connect the examples to a small runnable application, add automated tests for the validation and concurrency edge cases, and get feedback on whether the UTC day boundary matches the product's intended rule. I would also practice explaining how the job list handles an outdated request and why a timeout at an external job site cannot always be retried safely.

