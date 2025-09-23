# Create a markdown playbook describing how we'll use the two PDFs for generate-and-parse testing
from pathlib import Path
md_path = Path("/mnt/data/realestate_pdf_playbook.md")

content = """# Real‑Estate PDF Playbook (Generate → Parse → Verify)

**Scope:** This doc is the implementation guide for how we will use two *reference* PDFs in the test harness:
- `realestate_PDF/Texas-TXR-1101-Residential-Real-Estate-Listing-Agreement.pdf` (Texas REALTORS® TXR 1101 – Listing Agreement)
- `realestate_PDF/TREC-2024-commission.pdf` (TREC contract/commission reference form)

> These PDFs are **reference artifacts**. We do **not** edit or modify them directly. All filling happens against *copies* using deterministic scripts so we can regenerate and diff results.

---

## 0) Guiding Principles

1. **Immutable references:** The two PDFs in `realestate_PDF/` are read-only. Treat them as golden references.
2. **Deterministic generation:** All filled PDFs are produced from structured JSON (transactions, agents, brokerages, commission plans).
3. **Round‑trip tests:** Every generated PDF must be parseable back into JSON that matches the source inputs (allowing for formatting/rounding deltas).
4. **Schema-first:** We define field maps (JSON) → script uses that to fill and to parse in reverse.
5. **Single source of truth:** `transactions.json` (and related JSONs) are the only inputs; PDFs are outputs used to validate extraction reliability.
6. **Idempotent CI:** Re‑running the pipeline produces identical results (except timestamps embedded by libraries; we strip those when hashing).

---



# 2) Filling Strategy

We assume both PDFs are (ideally) **AcroForm** fillable. If a file is not fillable, we will:
- Clone a fillable template (using `pdf-lib` on Node.js or `borb/reportlab` on Python) by overlaying text at exact coordinates; and
- Maintain a **coordinate map** in the fieldmap JSON (fallback mode).

### 2.1 Libraries

- **Python path (default for test harness)**  
  - Read/Write: `pypdf` or `pdfrw` for AcroForm fields; `borb` or `reportlab` for positioning when needed.  
  - Text extraction: `pdfplumber` as fallback for parsing.
- **Node/Next.js (app integration later on Vercel)**  
  - Filling: `pdf-lib` (works well on Vercel runtimes).  
  - Parsing: server utility using `pdfjs-dist` text extraction or a microservice endpoint.

> We’ll start with **Python** for reproducible local CI and then mirror the logic in Node when integrating with the app.

### 2.2 Field Maps
you need to figure this out

3) Parsing Strategy (Cracking PDFs back to JSON)
3.1 Preferred: Read AcroForm values

If the filled PDF retains AcroForm fields (unflattened), read the field dictionary directly and map keys back to schema paths using the reverse of the fieldmap.

3.2 Fallback: Text extraction / OCR) Round‑Trip Verification

For every transaction:

Generate both PDFs.

Parse both PDFs back to JSON.

Merge the parsed fragments into a single parsed_txn.json view.

Compare against the source transaction record (subset defined by fieldmaps).

4.1 Diff rules

Exact match for names, addresses, enumerations.

Tolerances for currency/percent formatting (e.g., ±0.01) and whitespace.

Date: accept multiple US formats but canonicalize to ISO before diff.

4.2 Outputs

artifacts/reports/roundtrip_summary.json — counts: total, pass, fail, by field.

artifacts/reports/roundtrip_diff.md — table of failures with per‑field diffs & thumbnails (if we crop regions).

5) Commission Fields (Context)

While TXR 1101 is a listing agreement (commission % lives here) and the TREC contract controls price/terms, the actual paid commissions show on the settlement statement (ALTA/CD) at closing (not part of these two PDFs). For this harness, we will:

Store brokerage commission % on the listing and buyer sides in the transaction JSON.

Use those to fill the “commission percent/offer” areas on TXR 1101 (listing) and the appropriate commission fields/notes on the TREC form.

Keep the computed brokerage commission amounts in the transaction JSON for cross‑checks.

6) Test Matrix

30 transactions from data/transactions.json

Variations:

Price buckets: 300k, 600k, 1.2M, 2.4M, 3.0M

Financing: Cash/Conventional/FHA/VA

HOA: None / common Austin HOAs

Commissions: 2.5–3.5% (listing), 2.5–3.0% (buyer offer)

Quiet Dog as listing vs buyer side

Edge cases:

Long legal descriptions, unit numbers, hyphenated names

Large dollar values with commas

Seller contributions present/absent

) Next Steps (before app code)

Inspect the two PDFs to confirm AcroForm fields are present.

If present, enumerate field names and build *_fieldmap.json files.

If absent, record coordinates for all target fields and enable overlay‑write mode.

Implement fill_pdfs.py with AcroForm + overlay fallback.

Implement parse_pdfs.py with AcroForm → text → OCR cascading logic.

Implement compare_roundtrip.py with normalization/tolerance logic.

Run the full matrix on the 30 mock transactions and generate the diff report.

Iterate on fieldmaps until all round‑trip diffs are clean.

Only then start wiring the main site’s upload/fill/parse endpoints.

10) Acceptance Criteria

100% of fields we target in fieldmaps round‑trip clean across all 30 transactions.

Headless run (CI) produces stable artifacts and a zero‑diff report.

Scripts are idempotent; re‑runs do not cause non‑deterministic diffs.

Clear logs for any field that falls back to regex/anchor extraction.