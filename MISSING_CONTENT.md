# MISSING CONTENT & GAP RESOLUTION REPORT

**Audit Date:** 2026-12-13  
**Purpose:** Explicitly document every missing file, incomplete unit, omitted grammar point, missing audio resource, and missing exam blueprint found in the provided ENT203 source folder, together with the exact resolution implemented in the platform.

---

## 1. Missing Source Files / External Assets

| # | Missing Asset | Expected By | Observed Reality | Resolution Implemented |
|---|---|---|---|---|
| GAP-01 | `Speaking Exam Topics ENT303 Top Notch 3` | Master Prompt Section II (#7) | **File not present** in `g:\PROJECT FPT\ENT203 - TOP NOTCH 2 -FE 26`. | Logged accurately. Per curriculum rules, ENT303 (Top Notch 3) is out-of-scope for ENT203 and MUST NOT be included in ENT203 official exam prep. |
| GAP-02 | Official Pearson Classroom Audio MP3s (`www.english.com/topnotch3e`) | Top Notch 2 p.2 + Master Prompt Section VIII | **0 audio files** present in the repository or source directory. | Built a complete **30-lesson, 150-question TTS Listening Lab** (3 lessons per Unit, dialogues & monologues) using browser Web Speech API with multi-voice male/female support, speed control, sentence-level stepping, and graceful fallback notice when TTS is unavailable — explicitly disclosing that audio is **AI-authored TTS practice material, NOT official FPT/Pearson audio**. Admin panel also supports uploading/linking legally owned audio URLs. |
| GAP-03 | Official FPT University ENT203 Final Exam (FE) Blueprint & Real Past Papers | Master Prompt Section XIII | **Not present** in source documents. | Built **5 distinct full-length simulated Final Mock Tests** with configurable item count, timer, skill weighting, listening replay limits, and speaking prep/response timers — clearly labeled in UI as **"Simulated ENT203 Final Exam (Self-Authored Practice)"**, never claimed to be an official FPT FE paper. |
| GAP-04 | Real Vocabulary Section inside `ENT203 Final Exam Grammar - Lí Thuyết và Từ Vựng chi tiết` | File title claims "và Từ Vựng chi tiết" | File is 100% Grammar (38 pages, triplicate of Fall 2020 Grammar Notes); contains **0 vocabulary items**. | Extracted vocabulary from `ENT203_ Top Notch 2 - Vocabulary Unit Overview & Key Terms` (43p) + reconciled against official `Top Notch Level 2 - Third Edition.pdf` Unit 1–10 vocabulary boxes. |

---

## 2. Incomplete / Missing Curriculum Content Within Existing Files

| # | Gap Location | Missing Content | Resolution Implemented |
|---|---|---|---|
| GAP-05 | Speaking PDF (`Top Notch 2 - Speaking Topics`) | **Unit 10 (`Ethics and Values`) is 100% missing** (PDF stops after Unit 9 Q5). Also missing Speaking Exam Posters and Role-Play scripts. | Authored complete Unit 10 Speaking Q&A (10 questions), 30 Long-Turn Speaking Topics (3/Unit), 20 Role-Play Scenarios (2/Unit), and **20 Interactive Speaking Exam Posters** (all tagged `AI_AUTHORED`). |
| GAP-06 | Grammar Notes (all 4 Studocu Grammar PDFs) | Omitted key Top Notch 2 Unit 9 & Booster points: `just as / almost as / not quite as / not nearly as ... as`; `for + noun/V-ing` for purpose; Unit 8 `Transitive vs Intransitive verbs` & `Passive Participial Phrases`; Unit 5 `too many/too much/enough`, `fewer vs less`, `something/anything/nothing`; Unit 6 `would + V0` for repeated past actions; Unit 10 `should / ought to / had better / must / have to / be supposed to`. | Restored all missing topics directly from `Top Notch Level 2 - Third Edition.pdf` (Units 1–10 & Grammar Booster p.126–142) and integrated into Grammar Academy. |
| GAP-07 | Vocabulary PDF (43 pages) | **0% IPA transcriptions**, **0% Vietnamese phonetic aids**, **0% collocations/word families/synonyms/antonyms**, missing core textbook sets (`the hand` vocabulary in Unit 1, complete `car phrasal verbs` in Unit 4, `passive participial phrases` in Unit 8, `ethical idioms` in Unit 10). | Enriched 250+ high-yield ENT203 lexicon entries across all 10 Units with verified IPA, Vietnamese phonetic aid, cleaned examples, collocations, word families, synonyms/antonyms, and Web Speech pronunciation. |
| GAP-08 | Reading Assignment PDF (28 pages) | **10 out of 20 passages lacked answer keys** (Passages 3, 4, 5, 11, 12, 13, 14, 15, 16, 20), and **0 passages had Vietnamese paragraph translations, evidence highlights, or unit mapping**. Also lacked fresh unseen passages to prevent answer memorization. | Verified and authored complete evidence-backed keys, paragraph translations, keyword highlights, and vocabulary notes for all 20 passages, plus authored **10 new Unit 1–10 Reading Passages** (tagged `AI_AUTHORED`). |
| GAP-09 | Grammar & Vocabulary Practice Question Volume | Source PDFs contained only **20 Grammar MCQs** (`TÀI LIỆU ÔN TẬP`) and **0 Vocabulary quiz items**. | Authored a **640+ item verified practice bank** (320+ Grammar across all 8 formats + 320+ Vocabulary across multiple modes) plus separate unseen pools for Unit Mastery Tests and 5 Final Mock Tests. |

---

## 3. Technical / Assessment Limitations Transparently Disclosed

1. **Acoustic Pronunciation Scoring:** Standard browser Web Speech API (`SpeechRecognition`) returns text transcripts, NOT phoneme-level acoustic alignment. Therefore, the Speaking Simulator analyzes **grammar, target vocabulary usage, length/completeness, and topic relevance**, allows **audio recording & self-playback**, and provides a **transparent rubric / instructor pending review state** — it **never fabricates fake pronunciation scores**.
2. **Offline AI Teacher Mode:** When no external LLM API key (`OPENAI_API_KEY` or `GEMINI_API_KEY`) is configured in `.env`, the AI Teacher operates through a **deterministic backend pedagogical engine** grounded in the verified ENT203 Knowledge Base, Mistake Book, and Mastery Progress (no hallucinated answers, zero leaked keys). When an API key is supplied in `.env`, calls execute strictly server-side inside `/api/ai-teacher` and remain locked during active Exam/Mock Test sessions.
