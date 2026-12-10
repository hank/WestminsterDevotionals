# Content review: lessons 3–10 (as imported)

The lesson data in `site/data/lessons.json` was imported **exactly as the AI
generated it**. Before it is taught or published, these problems need fixing.
They are listed most serious first.

## 1. The chapter numbering does not match the Westminster Confession

The source file says the chapter list is "4 Providence, 5 Covenant of Grace,
6 Incarnation, 7 Christ the Mediator, 8 Holy Spirit, 9 Free Justification,
10 Adoption, 11 Sanctification, 12 Good Works." That is not the Confession's
order. The 1646 Confession's chapters are:

| Ch. | Title | Ch. | Title |
|----:|-------|----:|-------|
| 1 | Of the Holy Scripture | 10 | Of Effectual Calling |
| 2 | Of God, and of the Holy Trinity | 11 | Of Justification |
| 3 | Of God's Eternal Decree | 12 | Of Adoption |
| 4 | Of Creation | 13 | Of Sanctification |
| 5 | Of Providence | 14 | Of Saving Faith |
| 6 | Of the Fall of Man, of Sin, and of the Punishment thereof | 15 | Of Repentance unto Life |
| 7 | Of God's Covenant with Man | 16 | Of Good Works |
| 8 | Of Christ the Mediator | 17 | Of the Perseverance of the Saints |
| 9 | Of Free Will | | |

Consequences:

- "Of the Covenant of Grace", "Of the Incarnation of the Son of God" and
  "Of the Holy Spirit" are **not chapters of the 1646 Confession**. The
  covenant of grace is in ch. 7; the incarnation is in ch. 8 (8.2). A chapter
  "Of the Holy Spirit" exists only in the 1903 American (PCUSA) revision,
  as chapter 34.
- Creation (ch. 4), the Fall (ch. 6), Free Will (ch. 9) and Effectual Calling
  (ch. 10) are skipped entirely.
- "Lesson 2, God the Creator, Chapter 3" — ch. 3 is God's Eternal Decree;
  Creation is ch. 4.

## 2. Several "Confession quotes" are not in the Confession

These are presented to the family as the Confession's words, but are not
found in it:

| Lesson | Quote (opening words) | Status |
|---|---|---|
| 3 | "The almighty God hath created all things, and still upholds them…" (cited 4.4) | Not Confession text. The real 5.1 begins "God the great Creator of all things doth uphold, direct, dispose, and govern all creatures, actions, and things, from the greatest even to the least…" |
| 3 | "…by the ministry of angels, by the ministry of men…" (cited 4.2) | Not Confession text. |
| 4 | "The covenant of grace is God's eternal, free, and unconditional stipulation…" | Not Confession text. See 7.3 for the real wording. |
| 4 | "…maketh use of means, yet is free to work without, above, and against them…" | Real, but it is **5.3 (Providence)**, not the covenant chapter. |
| 5 | 6.2 / 6.4 incarnation quotes | Paraphrased. The real text is 8.2 ("The Son of God, the second person in the Trinity, being very and eternal God… did, when the fulness of time was come, take upon him man's nature…"). |
| 6 | "The Lord our God… did… determine to become the mediator…" | Not Confession text. Real 8.1: "It pleased God, in his eternal purpose, to choose and ordain the Lord Jesus, his only begotten Son, to be the Mediator between God and man…" |
| 6 | 7.3 secondary quote | Garbled ("covenant of grace, the covenant of works, and the covenant of grace"). Not Confession text. |
| 7 | "The Holy Spirit… is the author and finisher of all salvation in the elect." | Not Confession text. Also used as the memory line. |
| 7 | "…he quickens the dead, and worketh in them the new birth." | Not Confession text. |
| 8 | 9.1 justification quote | Close to real **11.1** but shortened and merged; the real text continues "not for any thing wrought in them, or done by them, but for Christ's sake alone…" |
| 8 | 9.3 quote | Close to real **11.3**, but the ending differs: real text reads "…did make a proper, real, and full satisfaction to his Father's justice in their behalf." |
| 9 | Main quote | A copy of the justification quote, not adoption. |
| 9 | "The adoption of the elect is the act of God, whereby he puts them into the relation and condition of children…" | Not Confession text. Real 12.1 begins "All those that are justified, God vouchsafeth, in and for his only Son Jesus Christ, to make partakers of the grace of adoption…" |
| 10 | Both quotes | Not Confession text. Real 13.1 begins "They, who are once effectually called, and regenerated, having a new heart, and a new spirit created in them, are further sanctified, really and personally, through the virtue of Christ's death and resurrection, by his Word and Spirit dwelling in them…" |

The "unpack" terms, memory lines, questions and "older boy review" in lessons
4, 6, 7, 9 and 10 are built on these invented phrases, so they need
rewriting along with the quotes.

## 3. Scripture text does not match the reference or the KJV

| Lesson | Reference | Problem |
|---|---|---|
| 3 | Proverbs 16:9 | KJV: "A man's heart deviseth his way: but the LORD directeth his steps." |
| 4 | Genesis 22:17-18 | Text begins with 22:12 ("now I know that thou fearest God…") and is not KJV wording. |
| 4 | Romans 4:5 | KJV: "But to him that worketh not, but believeth on him that justifieth the ungodly, his faith is counted for righteousness." |
| 5 | Philippians 2:5-7 | Text runs through verse 8. |
| 6 | 1 Timothy 2:5 | KJV: "…and one mediator between God and men, the man Christ Jesus." |
| 6 | John 10:18 | KJV: "No man taketh it from me…" |
| 6 | Romans 8:28 | Real verse, but unrelated to the mediator lesson. |
| 7 | John 16:8-11 | Garbled; verses 9–11 are wrong. |
| 7 | Ezekiel 36:26 | KJV: "A new heart also will I give you, and a new spirit will I put within you…" |
| 9 | Galatians 4:5 | Text shown is 4:7, and not KJV wording ("Wherefore thou art no more a servant, but a son…"). |
| 9 | Romans 8:14-17 | Verse 16 is missing and the rest is paraphrased. |
| 9 | 1 John 3:1 | KJV begins "Behold, what manner of love…" |
| 10 | James 2:17 | KJV: "Even so faith, if it hath not works, is dead, being alone." |

Other verses should also be checked word for word against a KJV.

## Suggested fix

Re-plan lessons 3 onward against the real chapter order (Creation,
Providence, Fall, Covenant, Christ the Mediator, …) and take every quote from
a trusted printed text, for example the Free Presbyterian Publications
edition, and the KJV. The app does not need to change: only
`site/data/lessons.json`.
