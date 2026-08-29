# Financial Health Investigator

An evidence-based financial analysis agent that analyzes transaction data, identifies financial risks, and generates actionable insights.

## Problem

Personal financial data often contains useful information about spending, cash flow, and financial habits, but raw transaction records are difficult to interpret.

Users may need to manually calculate:

- Monthly income and expenses
- Savings rate
- Spending by category
- Changes in spending behavior
- Cash-flow trends
- Potential financial risks

This makes it difficult to quickly understand overall financial health.

## Solution

Financial Health Investigator converts normalized transaction data into a structured financial investigation.

The system separates deterministic financial calculations from AI reasoning:

```text
CSV Transactions
      ↓
Validation & Parsing
      ↓
Deterministic Financial Analysis
      ↓
Investigation Report
      ↓
Lamatic AI Investigation
      ↓
Evidence-Based Insights
      ↓
Dashboard