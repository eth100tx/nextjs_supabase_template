# Quiet Dog Brokerage – Mock Data (Austin, TX)

This package contains machine‑readable mock data and SQL schema for a real estate commission application.

## Contents
- `brokerages.json`
- `agents.json`
- `commission_types.json`
- `agent_commission_assignments.json`
- `transactions.json`
- `schema.sql` (DDL for a simple relational layout)
- `notes.md` (data dictionary and assumptions)

## Notes
- All transactions are in Austin, TX, with Quiet Dog Brokerage on at least one side.
- Commission plans apply **only** to Quiet Dog agents and pay a percentage of the **Quiet Dog brokerage commission** on a graduated, cumulative YTD basis, plus optional flat adjustments.
- `transactions.json` includes fragments with the essentials from the TREC One to Four Family Residential Contract and a standard listing agreement.
