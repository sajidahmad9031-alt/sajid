
# Class report card

A small Node.js program that ranks students and makes a report card.

## How to run

```bash
npm start
npm test
```

## Example output

```text
Rank Name Total Average Grade
1    Neha  278   92.67   A
2    Asha  259   86.33   B
```

## Files

- `classdata.js`: the students and their marks
- `grades-lib.js`: `getGrade` and `average`
- `results.js`: `buildResults`, `subjectStats`, `formatReport`
- `report-card.js`: runs everything and saves `report.json`
