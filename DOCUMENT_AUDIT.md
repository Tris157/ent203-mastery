# DOCUMENT AUDIT REPORT — ENT203 MASTERY SYSTEM

**Audit Date:** 2026-12-13  
**Project Workspace:** `g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2`  
**Source Documents Directory:** `g:\PROJECT FPT\ENT203 - TOP NOTCH 2 -FE 26`  
**Audit Scope:** Full page-by-page extraction (`PyMuPDF` / `fitz` + `pdfplumber`) and manual pedagogical verification of all 9 PDF files found in the source directory (382 total PDF pages).

---

## 1. Executive Summary

- **Configured Workspace Discovery:** At session start, the active workspace directory `g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2` did not yet exist on disk. All source PDF documents were located in the sibling folder `g:\PROJECT FPT\ENT203 - TOP NOTCH 2 -FE 26`. The project repository was initialized in `g:\PROJECT FPT\FA 2026 ENT203 TOP NOTCH2` without mutating any raw source PDFs.
- **Total Files Audited:** **9 PDF files** (382 pages total; 379 pages with selectable text layers + 3 image-only cover/divider pages in the official Pearson textbook: PDF pages 1, 136, and 170).
- **Critical Structural Findings:**
  1. **Official Textbook Present:** `Top Notch Level 2 - Third Edition.pdf` (Pearson, 2015, 170 pages) is present and serves as the **authoritative Ground Truth (SSOT)** for ENT203 Units 1–10 syllabus, grammar, vocabulary, communication goals, and Grammar Booster rules.
  2. **Triplicate Grammar Notes:** Three separate Studocu PDFs (`ENT203 Final Exam Grammar`, `ENT203 Grammar Notes - Fall 2020`, and `Grammar ENT203 Comprehensive Notes`) are **re-packaged copies of the exact same Vietnamese grammar note** (identical error set; 89.6% raw string similarity before page-break normalization, >98% semantic overlap). Notably, `ENT203 Final Exam Grammar - Lí Thuyết và Từ Vựng chi tiết` contains **0% vocabulary** despite its title.
  3. **Severe Grammar & Answer Errors Detected:** Over **65 verified errors** were identified across the Studocu study notes, vocabulary tables, reading student-filled keys, speaking samples, and writing prompts — including lethal exam traps such as **inverted Yes/No short answers to Negative Yes/No Questions**, wrong formulas (`Would like + V0`, `S + not get usd to`, `not to + V`), opposite Vietnamese translations (`thicker` translated as "mỏng hơn", `can't stand` as "chịu đựng", `undercharge` as "phụ phí"), wrong reading answer keys (Passages 2, 10, 17, 18), and factual contradictions in Speaking samples (claiming to be an introvert while describing extrovert traits; calling the Mona Lisa a drawing by "French artist" Leonardo da Vinci).
  4. **Missing/Unprovided Files:**
     - `Speaking Exam Topics ENT303 Top Notch 3` mentioned in the project brief was **NOT present** in the source directory (and per policy is excluded from ENT203 core exam scope regardless).
     - **Unit 10 Speaking Topics** are completely absent from `Top Notch 2 - Speaking Topics for Final Exam Preparation - Studocu.pdf` (stops at Unit 9).
     - **Classroom Audio MP3s** referenced on page 2 of `Top Notch Level 2 - Third Edition.pdf` (`www.english.com/topnotch3e`) are NOT present in the local folder.
     - **Official FPT ENT203 Final Exam (FE) Blueprint / Past Papers** are NOT present; all Mock Tests in this platform are explicitly labeled as **AI-authored simulated practice exams**.

---

## 2. File-by-File Inventory & Classification

| # | Filename | Size | Pages | Text Layer | Level Alignment | Classification | Verification Verdict |
|---|---|---|---|---|---|---|---|
| 1 | `Top Notch Level 2 - Third Edition.pdf` | 150.54 MB | 170 | 167 text pages; 3 image-only (p.1 front cover, p.136 blank divider, p.170 back cover) | **Exact ENT203 (A2–B1)** | Official Textbook (Pearson 2015) — Ground Truth | **Authoritative SSOT** (copyrighted; do not redistribute verbatim publicly; used to verify all syllabus rules) |
| 2 | `TÀI LIỆU ÔN TẬP NGỮ PHÁP TOP NOTCH 2 (Unit 1-10) - Studocu.pdf` | 1.00 MB | 9 | 9/9 pages (Vietnamese diacritic font fragmentation) | **ENT203 (Unit 1–10)** | Concise Grammar Summary + 20 MCQs + Key | **Usable after correction** (Unit 3 misplaces `had better` from Unit 10 Booster; Unit 1 lists Participial Adj under Grammar instead of Vocab; Q12 meta-option) |
| 3 | `ENT203 Final Exam Grammar - Lí Thuyết và Từ Vựng chi tiết - Studocu.pdf` | 3.58 MB | 38 | 38/38 pages | **ENT203 (Unit 1–10)** | Detailed Grammar Notes (**Triplicate #1**; no vocab despite title) | **High Error Density — Must Correct** (30+ grammar, formula, spelling, translation errors) |
| 4 | `ENT203 Grammar Notes - Fall 2020_ Mastering Key Units - Studocu.pdf` | 3.55 MB | 38 | 38/38 pages | **ENT203 (Unit 1–10)** | Detailed Grammar Notes (**Triplicate #2**; missing 4 adverb-position lines on p.4 vs #3) | **Duplicate of #3** — Merged & deduplicated |
| 5 | `Grammar ENT203_ Comprehensive Notes on Present Perfect and More - Studocu.pdf` | 2.16 MB | 17 | 17/17 pages (U+E601 private-use glyph spaces) | **ENT203 (Unit 1–10)** | Detailed Grammar Notes (**Triplicate #3**; portrait re-layout of #3/#4) | **Duplicate of #3** — Merged & deduplicated |
| 6 | `ENT203_ Top Notch 2 - Vocabulary Unit Overview & Key Terms - Studocu.pdf` | 7.37 MB | 43 | 43/43 pages (698 numbered rows across Units 1–10) | **ENT203 (Unit 1–10)** | Bilingual Word Lists (Word, POS, Example, VI Meaning; **0% IPA**) | **Medium-High Error Density — Must Clean** (40+ wrong POS, wrong dictionary-sense examples, wrong translations, typos, `"Google it :)"` placeholders) |
| 7 | `ENT203 Reading Assignment_ Exploring Famous California Attractions - Studocu.pdf` | 4.02 MB | 28 | 28/28 pages (20 Reading Passages: 10 B1/PET + 5 TOEFL-style + 5 British Council/general) | **Mixed A2–B2 (ENT203 practice bank)** | 20 Reading Passages (Matching, T/F, T/F/NG, MCQ, Gap-Fill); partial student-filled answers | **Partially Incorrect Keys — Re-verified 100%** (Passages 3, 4, 5, 11–16, 20 lacked keys; student answers in Passages 2, 10, 17, 18 contained errors; Passage 20 factual height error `1486.6 m`) |
| 8 | `Top Notch 2 - Speaking Topics for Final Exam Preparation - Studocu.pdf` | 1.28 MB | 9 | 9/9 pages (Units 1–9 only; **Unit 10 missing**) | **ENT203 (Units 1–9)** | 46 Speaking Questions + Student Draft Answers | **High Error Density & Incomplete** (15+ grammar/tense/factual errors; Unit 10 completely missing; raw textbook prompts pasted into answers) |
| 9 | `ENT203 Writing Topics_ Paragraph Writing Exercises and Guidelines - Studocu.pdf` | 1.34 MB | 10 | 10/10 pages (Units 1–10; 20 paragraph prompts with frames & vocab) | **ENT203 Supplementary (Writing)** | Supplementary Writing Guide (NOT official exam section unless announced) | **Usable as Supplementary / Speaking Ideation** (3 minor grammar frame errors corrected; kept strictly separate from core 5 exam skills) |

---

## 3. Page-Access Integrity Declaration

Every page of all 9 PDFs was programmatically inspected via `PyMuPDF` (`fitz`):
- **Accessed & Read 100%:** All 212 pages across the 8 Studocu PDFs (`chars >= 146` on every single page; 0 blank or unreadable pages).
- **Textbook (`Top Notch Level 2 - Third Edition.pdf`, 170 pages):** Scope & Sequence (PDF p.6–9), Unit 1–10 lesson structure & core boxes (PDF p.16–135), Reference Charts (PDF p.137–139), Grammar Booster (PDF p.140–156), Writing Booster headers (PDF p.157–166), and Pop Lyrics headers (PDF p.167–169) were directly extracted and verified. Three pages had `0` extracted text characters and were verified as image-only pages: PDF p.1 (front cover, 2494×3358), PDF p.136 (section divider before Reference Charts, 906×1193), and PDF p.170 (back cover, 2494×3358).
- **Audio Assets:** No `.mp3`, `.wav`, or audio files exist in the directory. No false claim of accessing official Pearson audio is made.

---

## 4. Handling Decisions

1. **Ground Truth Precedence:** Whenever a Studocu file conflicts with `Top Notch Level 2 - Third Edition.pdf`, the official Pearson textbook + standard Cambridge/Oxford grammar rules take precedence, and the discrepancy is logged in `CORRECTION_LOG.md`.
2. **Deduplication:** The 3 triplicate grammar notes (#3, #4, #5) are consolidated into a single clean, error-free Grammar Knowledge Base organized strictly by Top Notch 2 Units 1–10 (separating Core Unit Grammar from Grammar Booster extensions).
3. **Writing Scope Boundary:** Content from `ENT203 Writing Topics` is preserved solely as supplementary ideation/speaking-support material and is **excluded** from the 5-skill ENT203 Final Exam Mastery gating and Mock Test score weights.
4. **Provenance Tagging:** Every item in the database carries an explicit `sourceType` (`SOURCE_DOCUMENT`, `CORRECTED_FROM_SOURCE`, `AI_AUTHORED`, `EXTERNAL_REFERENCE`) and `verificationStatus` (`VERIFIED`, `PENDING_REVIEW`).
