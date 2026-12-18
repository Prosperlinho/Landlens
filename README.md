# LandLens 🔍

**Before you pay for land, understand the paper.**

Built for **Zura Hack: Beta Edition** (Social Impact track) by [@MerginDorn](https://x.com/MerginDorn).

## The problem
Most people buying land in Nigeria are handed photocopies of survey plans, Certificates of Occupancy (C of O), Deeds of Assignment, or Governor's Consent documents written in dense legal language. They often don't understand:
- What the document actually proves
- What it does **not** prove
- Common red flags (missing Governor's Consent, unregistered survey, photocopy-only, mismatched names/coordinates)

That gap is where land fraud lives — life savings lost to paper the buyer couldn't decode.

## The product
Upload a photo/scan (OCR runs in the browser) or paste the text, and LandLens gives you:

1. **Verdict + confidence score** — 🟢 looks consistent / 🟡 caution / 🔴 DO NOT PAY YET
2. **Plain-language breakdown** — what it proves, what it does not prove
3. **Red-flag scan** — photocopy-only, missing Governor's Consent, unregistered survey, no seal/registration number, seller name mismatch, pressure tactics
4. **AI deep-check (Gemini)** — summary, document-specific risks and the single most important next step
5. **Pidgin mode** — the verdict explained the way people actually talk
6. **Shareable verdict card** — send the result to family on WhatsApp/X before anyone pays
7. **Verify-before-you-pay checklist** — land registry search, surveyor-general confirmation, seller ID + chain of title, physical inspection, lawyer review

Try the two samples: a risky deed (photocopy, consent pushed to buyer, seller not on document) vs a clean registered C of O.

## Live demo
https://landlens-green.vercel.app

## Tech
- Vanilla HTML/CSS/JS, zero build, instant load
- Tesseract.js OCR in-browser; only extracted text is sent to the AI deep-check, and LandLens does not store documents
- Gemini API via a Vercel serverless function for document-specific analysis
- Rules engine encoding Nigerian land-document practice
- Deployed on Vercel

## Roadmap
- Yoruba / Hausa / Igbo explanations (Pidgin is live)
- Coordinate extraction + map plot of survey beacons
- Registry search guidance per state
- Lawyer marketplace for verified review

> LandLens explains documents; it is not a lawyer. Always confirm at the land registry.
