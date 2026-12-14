# Report card: plan
## Input
- students with marks in maths, science and english (classdata.js)
## Output
- A ranked table: rank, name, total, average, grade
- For each subject: the topper and the class average
- report.json with all the results
## Steps
1. For each student: total, average and grade
2. Sort by total and add the rank
3. For each subject: topper and class average
4. Print the report
5. Save report.json
## Files
- classdata.js the data
- grades-lib.js getGrade, average
- results.js buildResults, subjectStats, formatReport
- report-card.js runs everything
- results.test.js the tests