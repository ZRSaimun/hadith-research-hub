# Data model

## Hadith

- id: stable internal ID
- canonical_text_key: groups exact or near-exact occurrences only after review
- matn_ar: Arabic text
- translations: language, text, translator, licence and review status
- isnad_ar: chain as transmitted by the source
- narrators: ordered narrator IDs
- topic_tags: controlled tags
- status: draft, source-checked, scholar-reviewed or published

## Occurrence

One occurrence in one collection and edition.

- collection
- compiler/author
- book and chapter
- hadith number as displayed by that edition
- URL or bibliographic citation
- source language
- grading exactly as stated by a named authority
- edition and numbering notes
- relationship to the canonical record: exact, wording variant, abridged, or related

## Narrator

- name and kunya
- generation: Sahabi, Tabi'i, Atba' al-Tabi'in or later
- biographical source
- identity-confidence note
- chain position

## Verification

- checker
- date
- source consulted
- check type
- result
- notes
- immutable source snapshot/hash where legally and technically possible

## Important distinction

Sahih, hasan and da'if are scholarly classifications of a report or chain. They are not interchangeable with hujjah in every legal or theological discussion. The website must display authenticity, scholarly grading and our educational takeaway in separate fields.
