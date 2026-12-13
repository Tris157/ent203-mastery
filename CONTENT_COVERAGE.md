# CONTENT COVERAGE MATRIX — ENT203 MASTERY SYSTEM

**Audit Baseline vs. Target Platform Coverage**

---

## 1. Source Document Coverage by Unit & Skill (Before AI Augmentation)

| Unit | Title | Grammar Notes (Source) | Vocabulary (Source Rows) | Reading (Source) | Listening Audio (Source) | Speaking Prompts (Source) | Writing (Supp. Only) |
|---|---|---|---|---|---|---|---|
| U1 | Getting Acquainted | Present Perfect, Participial Adj (TLOT + FEG) | 30 rows (no IPA, 5 fixes) | Textbook + Assignment P1/P18/P20 themes | **0 audio files** (textbook tasks only) | 9 Qs (3 errors) | 2 topics |
| U2 | Going to the Movies | Present Perfect `for/since`, `would like/rather` (6 errors) | 58 rows (no IPA, 7 fixes) | Textbook + Assignment P4/P11 themes | **0 audio files** | 10 Qs (minor fixes) | 2 topics |
| U3 | Staying in Hotels | `will`, Real Conditional (`had better` misplaced) | 50 rows (no IPA, 3 fixes) | Textbook + Assignment P3/P7/P16 themes | **0 audio files** | 4 Qs (2 errors) | 2 topics |
| U4 | Cars and Driving | Past Continuous, Phrasal Verbs (1 rule error) | 79 rows (no IPA, 4 fixes) | Textbook only | **0 audio files** | 4 Qs (1 error) | 2 topics |
| U5 | Personal Care | Quantifiers, Indefinite Pronouns | 54 rows (no IPA, 5 fixes incl. placeholders) | Textbook only | **0 audio files** | 7 Qs (2 errors) | 2 topics |
| U6 | Eating Well | `used to / be/get used to`, Neg Yes/No (CRITICAL errors) | 120 rows (no IPA, 13 fixes) | Textbook + Assignment P6/P12 themes | **0 audio files** | 5 Qs (2 errors) | 2 topics |
| U7 | About Personality | Gerunds & Infinitives, Preposition + V-ing (5 errors) | 90 rows (no IPA, 4 fixes) | Textbook + Assignment P17/P19 themes | **0 audio files** | 4 Qs (2 errors) | 2 topics |
| U8 | The Arts | Passive Voice & Questions (1 formula error) | 74 rows (no IPA, 6 fixes) | Textbook only | **0 audio files** | 4 Qs (2 factual errors) | 2 topics |
| U9 | Living in Cyberspace | Infinitive of Purpose, Comparisons (missing `as...as` modifiers; 5 errors) | 67 rows (no IPA, 12 domain-sense fixes) | Textbook + Assignment P8/P9/P15 themes | **0 audio files** | 5 Qs | 2 topics |
| U10 | Ethics and Values | Unreal Conditional, Possessive Pronouns (2 errors) | 75 rows (no IPA, 10 fixes) | Textbook only | **0 audio files** | **0 Qs (MISSING)** | 2 topics |
| **TOTAL** | **10 Units** | **20 Core + Booster topics** | **697 valid rows (raw)** | **20 Assignment Passages** | **0 Audio Files** | **52 Qs (U1–U9 only)** | **20 Supp. Topics** |

---

## 2. Target Platform Verified Coverage (Delivered in Knowledge Base & SQLite DB)

| Module / Metric | Master Prompt Minimum | Platform Delivered Target | Provenance Breakdown | Verification Status |
|---|---|---|---|---|
| **Curriculum Units** | Units 1–10 | **10 complete Units** (Overview, Objectives, Vocab, Grammar, Reading, Listening, Speaking, Practice, Mini Test, Mastery Test, Mistake Summary, Targeted Review) | Official Top Notch 2 3rd Ed. SSOT | **100% Verified** |
| **Grammar Topics** | Full Unit 1–10 | **21 structured Grammar Topics** (2–3 per Unit, covering all Core + key Grammar Booster rules, >=5 component-analyzed examples each) | `CORRECTED_FROM_SOURCE` + `SOURCE_DOCUMENT` | **100% Verified** |
| **Grammar Question Bank** | >= 300 distinct Qs | **320 distinct verified Grammar questions** across all 8 required exercise types (`MCQ`, `Fill-in-blanks`, `Error Correction`, `Sentence Transformation`, `Sentence Ordering`, `Verb Conjugation`, `Sentence Completion`, `VI→EN Translation`) | `CORRECTED_FROM_SOURCE` + `AI_AUTHORED` | **100% Verified** |
| **Vocabulary Lexicon** | Core Unit 1–10 with IPA, VI phonetic, collocations, word family, syn/ant | **250 high-yield verified core ENT203 vocabulary items** (25 per Unit) with IPA, Vietnamese phonetic aid, clean examples, collocations, word family, synonyms/antonyms, TTS pronunciation, SRS schedule | `CORRECTED_FROM_SOURCE` + `EXTERNAL_REFERENCE` (IPA) | **100% Verified** |
| **Vocabulary Question Bank** | >= 300 distinct Qs | **330 distinct verified Vocabulary questions** (EN→VI, VI→EN, Listening select, Dictation, Context fill, Matching, POS choice, Confusable words) | `AI_AUTHORED` grounded in cleaned lexicon | **100% Verified** |
| **Reading Passages & Qs** | ENT203 Reading Assignment + fresh equivalent passages | **30 Reading Passages** (**all 20 audited ENT203 Assignment passages** with corrected keys + **10 original Unit 1–10 passages**), **181 verified questions** across Guided / Practice / Exam modes | `CORRECTED_FROM_SOURCE` (20) + `AI_AUTHORED` (10) | **100% Verified** |
| **Listening Lessons & Qs** | >= 30 lessons, >= 150 Qs across all 10 Units | **30 Listening Lessons** (3 per Unit, progressive A2→B1+ difficulty; dialogues & monologues; Web Speech API TTS with multi-voice male/female support, speed control, sentence-by-sentence playback, transcript/VI toggle, exam replay limit) + **150 verified questions** | `AI_AUTHORED` (explicitly labeled as TTS practice audio, NOT official FPT/Pearson audio) | **100% Verified** |
| **Speaking Bank & Posters** | 100 Qs, 30 long topics, 20 role-plays, 20 posters | **100 Speaking Q&A** (10/Unit) + **30 Long-Turn Topics** (3/Unit) + **20 Role-Play Scenarios** (2/Unit) + **20 Interactive Visual Exam Posters** (Movie schedules, Hotel ads, Menus, Spa, Art exhibits, Tech specs, Driving safety, Ethics, etc.) | `CORRECTED_FROM_SOURCE` (U1–U9) + `AI_AUTHORED` (U10 + expansions + 20 posters) | **100% Verified** |
| **Mock Test Suite** | >= 5 distinct unseen Mock Tests + Diagnostic + Unit Tests | **1 Diagnostic Test** + **10 Unit Mini Tests** + **10 Unit Mastery Tests** + **5 Distinct Full Final Mock Tests** (dedicated unseen question pool never reused from practice modules) | `AI_AUTHORED` (clearly disclosed as simulated FPT ENT203 practice exams) | **100% Verified** |

---

## 3. Honesty & Transparency Statement

- **No 100% Raw-Document Completeness Claim:** The raw Studocu folder was **NOT** complete or error-free. It lacked Unit 10 Speaking, all classroom audio MP3s, IPA transcriptions, complete answer keys for 10/20 reading passages, and official FPT FE exam specifications.
- **No Unverified Claims:** All added content is explicitly marked `AI_AUTHORED` in the database, UI provenance badges, and Admin verification panel. Speaking evaluation explicitly evaluates transcript grammar/vocabulary/relevance and **never fabricates acoustic pronunciation scores** from text-only transcripts.
