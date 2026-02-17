#  SmartFinance – Full-Stack Financial Intelligence Platform

A comprehensive, Moneycontrol-style financial tools and comparison platform built using **React, Flask, and PostgreSQL**, designed for interactive financial analysis, taxation computation, and structured product comparison.

This system integrates real-world financial logic, backend APIs, persistent storage, and automated data scraping.

---

#  System Architecture

### 🔹 Frontend

* React
* TypeScript
* Tailwind CSS
* Recharts (data visualization)

### 🔹 Backend

* Flask (REST API)
* PostgreSQL (Relational Database)
* Python Financial Computation Engine

### 🔹 Data Layer

* Selenium (dynamic scraping)
* BeautifulSoup (HTML parsing)
* Structured Excel Export
* PostgreSQL normalization & storage

---

#  Core Modules

---


##  Complete Financial Calculator Suite

Backend-powered calculators including:

* Advanced EMI (extra repayment, rate change)
* SIP / SWP
* FD / RD
* Retirement Planning
* GST
* Capital Gains
* Inflation / Future Value
* Loan Affordability
* CGPA Conversion
* Financial Goal Planning
* Income Tax Calculator (Government Logic Replication)
All financial logic implemented in Python and exposed via REST APIs.

---

##  Credit Card Comparison Engine

A database-driven comparison system.

###  Filters

* Rewards
* Travel
* Fuel
* Premium
* Bank Issuer
* Network
* Age / Income / Credit Score
* Fees
* Employment Type

###  Sorting

* Rating
* Recency
* Annual Fee
* Reward Strength

PostgreSQL stores structured card attributes for optimized filtering queries.

---

##  Data Scraper & Normalization Engine

### Built Using

* Selenium
* BeautifulSoup
* Python
* PostgreSQL

###  Capabilities

* Scrapes official bank credit card pages
* Scrapes aggregator platforms
* Extracts:

  * Fees (joining, annual, withdrawal, late payment)
  * Reward structures
  * Lounge access
  * Milestone benefits
  * Insurance coverage
  * Fuel surcharge waiver
  * Eligibility criteria
* Cleans & normalizes data
* Stores structured attributes in PostgreSQL
* Generates multi-sheet Excel exports

---

#  Database Design

PostgreSQL relational schema includes:

* Users
* Credit Cards
* Card Benefits
* Fees Structure
* Reward Categories
* Eligibility Criteria
* Tax Records (optional)
* Calculation Logs

Indexed fields enable fast filtering and sorting.

---

#  API Structure (Flask)

Example endpoints:

```
POST /api/tax/calculate
POST /api/emi/calculate
GET  /api/cards
GET  /api/cards/filter
POST /api/sip/calculate
```

JSON-based request/response handling.

---

#  Key Highlights

✔ Backend-driven financial logic
✔ Database-backed product comparison
✔ RESTful API architecture
✔ Real-world taxation implementation
✔ Scalable and modular design
✔ Data scraping + structured persistence
✔ Interactive visualization layer

---










This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
