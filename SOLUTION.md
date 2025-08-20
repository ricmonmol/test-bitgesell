# Quick Notes

## `readFileSync` vs `readFile`

- **`readFileSync`**: Blocking method, execution stops until the file is fully read.
- **`readFile`**: Non-blocking (asynchronous), execution continues while the file is being read. Recommended for scalable apps.

---

## `for` Statement Instead of `reduce`

- Removed the reduce function and replaced it with a `for` loop n the stats.js file.

---

## Tests

- Write automated jest **unit tests** to ensure code correctness for correct and error scenarios in the items routes.

---

## Validate Item in Post Items

- Validation of the item in incoming request data.

---

## Paginated Both Sides

- Pagination should work:
  - **Backend** → limit, offset/page fixed.
  - **Frontend** → manage page state, hardcoded 4, navigation (next/prev) pending.
