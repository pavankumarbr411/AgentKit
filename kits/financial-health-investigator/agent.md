# Financial Health Investigator

## Purpose

The Financial Health Investigator analyzes normalized financial transaction data to identify spending patterns, cash-flow trends, and potential financial risks.

It combines deterministic financial analysis with an AI reasoning layer to produce clear, evidence-based financial insights.

## Input

The investigator receives normalized transaction data using the project's canonical transaction contract:

- `date`
- `description`
- `amount`
- `type`
- `category`

The V1 implementation assumes that transaction data has already been normalized into this canonical format.

Bank-specific CSV formats are outside the V1 scope and can be supported later through import adapters.

## Analysis

The deterministic analysis layer calculates:

- Total income
- Total expenses
- Net cash flow
- Savings rate
- Monthly financial summaries
- Category-level spending
- Financial trends
- Financial risk signals

The analysis layer is responsible for calculations and evidence generation.

## AI Investigation

The AI layer receives the structured investigation evidence and explains the findings in clear language.

The AI should:

1. Explain important financial patterns.
2. Highlight meaningful risk signals.
3. Connect conclusions to the provided evidence.
4. Provide practical and actionable recommendations.
5. Clearly distinguish observed facts from recommendations.
6. Avoid inventing transaction data or financial facts.

## Evidence Policy

Every significant finding should be supported by evidence from the deterministic analysis layer.

The AI must not create unsupported numerical claims.

If the available evidence is insufficient to make a conclusion, the investigator should explicitly state that limitation.

## Output

The investigator produces a structured report containing:

- Financial summary
- Monthly analysis
- Category analysis
- Trends
- Risk signals
- Evidence-backed findings
- Recommendations

## V1 Scope

The first version focuses on:

- Canonical five-column transaction data
- Deterministic financial analysis
- Risk detection
- Evidence-based AI investigation
- Clear reporting

The following are intentionally deferred:

- Automatic bank CSV format detection
- Direct bank integrations
- Investment analysis
- Tax analysis
- Financial account synchronization