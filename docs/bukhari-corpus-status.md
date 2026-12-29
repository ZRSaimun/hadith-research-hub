# Sahih al-Bukhari corpus status

## Supplied corpus

The project now has nine volume PDFs covering the Hadith range 1-7563, plus an additional searchable English compilation. The nine volume files are the preferred corpus for page-level checking because their filenames identify the Hadith ranges.

| Volume | Hadith range | PDF pages |
|---|---:|---:|
| 1 | 1-875 | 481 |
| 2 | 876-1772 | 467 |
| 3 | 1773-2737 | 541 |
| 4 | 2738-3648 | 507 |
| 5 | 3649-4473 | 457 |
| 6 | 4474-5062 | 461 |
| 7 | 5063-5969 | 449 |
| 8 | 5970-6860 | 449 |
| 9 | 6861-7563 | 481 |

## Processing rule

Each report will be processed as a separate occurrence. The record will preserve volume, PDF page, book, chapter, printed Hadith number, narrator wording, matn, sanad where printed, translation, footnotes and any cited cross-reference.

The cross-reference field will distinguish:

- exact or near-exact parallel wording
- a different chain carrying the same report
- a shorter or longer wording variant
- a related report with a different event or meaning
- a compiler's internal repetition

A report will not be called independently corroborated simply because it appears in several chapters of Bukhari.

## Current state

Text extraction and volume-level indexing are complete. The line-by-line scholarly cross-reference and translation review are still in progress. No entry will be marked fully verified until its source page, Hadith number, chain and parallel references have been checked.

The first research batch starts with the opening Book of Revelation. Bukhari 1 is the intentions Hadith narrated by Umar, and the public source page is https://sunnah.com/bukhari:1. The site will show both the supplied PDF page and the external source page.
