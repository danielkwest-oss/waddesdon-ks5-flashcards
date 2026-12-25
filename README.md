# Waddesdon Science: KS5 Starter Flashcards

Lesson-starter flashcards for sixth form, six at a time, for a PC or projector.

| Subject | File | Questions | Subtopics |
|---|---|---|---|
| AQA A-level Biology (7401/7402) | `biology.js` | 901 | 53 |
| AQA A-level Chemistry (7404/7405) | `chemistry.js` | 1,733 | 91 |
| AQA A-level Physics (7407/7408) | `physics.js` | 1,905 | 106 |
| OCR Applied Science (H151): F180, F181, F182, F185, F186 | `applied.js` | 979 | 97 |

## Editing a question

Open the subject's file, press the pencil, change the text between the quote marks and commit. Each line is
`["question", "answer", "labels", "diagram"],` and the last two are optional.

- **Labels**, separated by spaces: `ms` maths, `ext` extended, `rp1` to `rp12` required practical, `eq` data sheet, `eqr` recall,
  `fav` exam favourite, `given` given in exam, `mech` mechanism, `pr` practical, `nea` NEA.
- **Diagram** is a name from `diagrams.js` or `structures.js`, for example `p-stress-strain`. To remove one, delete the name.

The app updates itself after GitHub republishes it, and tells people which subtopics changed.

## Telling people what's new

Add an entry to the top of `whatsnew.json` with the next `id`, the date and one or more notes. Question edits are listed automatically.

## Linking straight to a subtopic

Open the subtopic and copy the address, for example `#P/3.4.2.2` or `#A/F186-1.2`. It can go on a lesson slide.
`#P/3.4` opens a random six from a whole topic, and `#P/3.4/choose` opens its question list.
