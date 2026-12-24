# SmartSpend

An expense tracker that sorts your expenses by itself. Node.js, Express, no AI library.

![Dashboard](docs/dashboard.png)

## What it can do
- Imports bank CSV files with line-numbered error reports and duplicate-safe counting (two teas on one day stay two expenses).
- Stores amounts in integer paise and formats rupees in Indian grouping (`₹1,23,456.50`).
- Classifies expenses with a from-scratch Naive Bayes model and learns when you confirm a category.
- Serves a REST API and 5-part web dashboard with month switching, click-to-filter bars, and live guessing.

## Start it
```bash
npm install
npm test
node cli.js import data/bank.csv
node cli.js import data/bank.csv
node cli.js brain
node cli.js report
npm start