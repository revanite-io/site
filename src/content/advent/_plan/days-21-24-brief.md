# Brief: write Advent of Gemara Days 21 to 24

Written 2026-12-19 for one writing agent. Eddie (the author) will read the result and hopes not to rewrite it.

## The job

Write the last four days of a 24-day interactive story that teaches Gemara (a layered model for governance,
risk and compliance documents) to readers. Each day is a short story in the second person with three or four
exercises placed in it. Days 1 to 20 are written. Days 21 to 24 exist as old drafts that follow a plan which
has since changed. Rewrite them to the plan below: final-quality prose and working exercises.

Work only in `src/content/advent/day-21`, `day-22`, `day-23` and `day-24` (repo root:
`/Users/home/dev/rev/site`). Do not edit any other file. Do not commit, switch branches or push.

## Keep your context small

Read only these, once:

- `CLAUDE.md` at the repo root: the paragraph on Advent days lists every exercise type and its fields.
- `src/content/advent/day-18/index.yaml` and `day-20/index.yaml`: Eddie's own prose. This is the voice to match.
- `src/content/advent/day-19/` (all files): the audit lesson the last days build on.
- `src/content/advent/day-20/` exercises: the audit's head, and the format of a table and a code exercise.
- `src/content/advent/day-10/index.yaml`: the published catalogs and policy, for exact ids and wording. Search
  it for the ids named below; do not study the whole file.
- The existing files in `day-21` to `day-24`: reuse or rework their exercises where the plan says so.

Do not search the web, read Gemara's schema or docs, read loader source, or read other days. Where you are
unsure of a schema field, a published fact or a ruling, do not research it: write your best version and leave a
comment line starting `# STUB:` at that spot in the exercise file saying what is unsure. A stub must still build.

## What has happened (all published or ruled)

- **You** are a human consultant brought to the North Pole by Santa to help the Software Development (SD) team
  meet the EU Cyber Resilience Act before Christmas. Since Day 20 you are also the auditor.
- **The elves.** Sandabütz ("Sandy"): Christmas Operations Officer, old, suspicious, long fingers, reads
  everything twice. Amka: leads the SD team, keeps the whiteboard and a notebook. Pell: builds things, eager.
  Oda: sceptical, says little. Lily: old enough to remember the year they missed Christmas. Her team goes to the second shift after
  Christmas (it works weekends only until then), and she takes over with the monitoring policy. Santa is warm, large, and afraid of only one thing: trouble with the law.
- **Stakes.** Santa is fine if some toys are held back. The elves are not: they draw their energy from contact
  with humans, so fewer deliveries means less energy for every elf next year.
- **The documents.** A Guidance Catalog, Threat Catalog, two Control Catalogs (`north-pole-controls`, about
  toys, and `sd-process-controls`, about the team's own process), a Risk Catalog (`north-pole-risks`), and a
  Policy (`sd-toy-software-policy`, version `2026.12.18`). A plugin writes an Evaluation Log for every kind of
  toy. A pipeline gate holds back any toy whose log is not green; its run history stands in for an Enforcement
  Log. Bills of materials live in a registry (the asset inventory). Logs live in the record store. The SD team
  writes all toy software; workshops only assemble.
- **The board.** Amka's whiteboard counts kinds of toy that are still red: 96 of 1,012 since Friday the 18th.
- **Day 19 (Sat).** The team read a finished Audit Log. An audit result is one of four types:
  Strength (the criteria are met, and the evidence shows it clearly), Observation (something worth noting that
  doesn't break the criteria), Finding (the evidence shows the criteria were not met), Gap (the evidence can't
  show whether the criteria were met, including when nothing checks at all). A recommendation can be
  `required: true`.
- **Day 20 (Sun).** You are responsible for the audit, Sandabütz is accountable, the SD team is consulted and is
  the target. Audit id `north-pole-audit-2026-12`; your party id `human-consultant`. Then the false win: counted
  by kind, under a tenth is held back. You count by child and find that five very popular toys (the story
  tablet and four that are never named) are the main gift of half the world's children, and all five are held
  back for unpatched vulnerabilities. That brings on the risk `slow-compliance` (Critical). Pell's last line:
  "Tomorrow we fork the code and fix it ourselves."

## The four days

The team preps while you audit. You do not fix toys: you are the auditor. Each day opens with the board in one
line. The count stays high enough that nobody feels safe before Wednesday night.

| Day | Date | You (the audit) | The team (prep) | Board |
| --- | --- | --- | --- | --- |
| 21 | Mon 21 Dec | Fix what the audit is held to; gather evidence | Forks the code and starts fixing | 96 |
| 22 | Tue 22 Dec | Design review; write its two results | First fixed builds go green | your choice, about 70 |
| 23 | Wed 23 Dec | Operation review; write the results and the summary | The five popular toys go green | your choice, about 30, then lower |
| 24 | Thu 24 Dec | Santa reads the audit; the sleigh leaves | Lily's policy takes over at midnight | 4 |

**Day 21, criteria and evidence.** An audit starts as two piles: what the team said it would do (criteria) and
what shows whether it did (evidence). The criteria are the policy at version `2026.12.18` and the two Control
Catalogs. Because the catalogs are criteria too, a requirement the policy excludes is still in view; that sets
up Tuesday. Evidence need not be Gemara: the pipeline's run history counts if a reader can find it. You also
tell the team what proof of the fix you will need on Wednesday: each fixed toy's passing Evaluation Log.
Keep `criteria-or-evidence-sort` and `pipeline-run-evidence-fill-in-the-blank`. Replace
`entry-id-multiple-choice` (Eddie dislikes exercises that ask the reader to spot a missing field) with one on
what the audit is held to. The old draft's "scare" and its "Santa reads on Wednesday" are both out of date.

**Day 22, the design review.** Before asking whether the team followed its documents, you ask whether the
documents hold together: each one is judged against the layer it cites (controls against threats and guidance,
the policy against risks). You find exactly two things, both already true in the published documents:

1. **Gap.** The threat NP-THR-02 (intake bottleneck) is answered by the control NP-INTAKE-02, whose only
   requirement, NP-INTAKE-02.01, the policy has excluded since Day 18 because nothing checks it. Only NP-TIME-01
   still names that threat. And the policy still lists the risk `slow-compliance` under `risks.mitigated`.
   This is one result, with a required recommendation: name what runs the intake check, in the monitoring
   policy, starting in January. It should sting: `slow-compliance` is the risk Sunday's count brought on.
2. **Observation.** The controls NP-REC-02 and NP-TIME-01 answer threats but follow no guidance. Gemara allows
   that, so no criteria are broken, and it gets no recommendation.

You write both results today. All four exercises are new. Nothing else is wrong with the design: invent no
further faults.

**Day 23, the operation review.** Now you read the logs and runs against the policy and write what they show:

- Finding: thirty-eight toys had no bill of materials on file when the sweep first ran on the 15th. All are
  fixed. It stays in the audit.
- Strength: every one of the 1,012 kinds has an Evaluation Log, and the gate held back every red toy.
- Observation: the team keeps pipeline run history in place of an Enforcement Log. The policy never asked for
  one.
- The remediation: the five popular toys were held back, SD forked the code and fixed it, and their new logs
  pass. An Audit Log has no field for a remediation, so it is recorded as a result whose evidence cites those
  passing logs. Its result type is not ruled: pick one, mark it `# STUB:`, and do not make an exercise's
  answer depend on it.

The summary is written last. Then Sandabütz asks you to take the Finding out, since it is fixed. You keep it:
you are responsible for the audit and he is accountable for it, and an audit that hides a fixed fault can't be
checked. The day ends with him taking the copy for tomorrow. Move the four exercise files from the old
`day-22` here and rework them (`git mv` is fine): the results-to-types match loses its Gap, which is now
Tuesday's.

**Day 24, Santa reads the audit, and Christmas Eve.** Santa reads the summary, then asks questions until he
reaches the law, each answered by one document a layer down. He asks about the Finding and Sandabütz answers
for it himself. Four kinds of toy are still red and stay behind under the policy's own line: "A toy that fails
this gate stays off the sleigh until it's patched." A good audit does not claim nothing can go wrong. Santa says
yes. Then the celebration: Lily takes over at midnight with the monitoring policy, and the sleigh leaves.
Move the old `day-23` exercises here. `santa-questions-match-pairs` and `what-it-was-for-fill-in-the-blank`
overlap: keep one. Keep `santa-secret-choice.yaml` and the two bracketed "Placeholder, Eddie's to write" blocks
exactly as they are. Include one short beat in which you see that there are several sleighs and learn that the
elves have always said "the sleigh" as a figure of speech; every other line keeps the singular.

## Story rules

- Second person, present tense, as in Days 18 and 20. Curly quotes. Paragraphs of one to three sentences.
- Eddie reads with ADHD and dyslexia. One thing happens per paragraph. A jump in time gets its own line.
  Never create an object or skip hours inside a clause.
- Plain words. No clever closing lines, no "not X but Y" turns, no lists of three for rhythm.
- The story's problem comes first and the Gemara lesson answers it. Do not add incidents, toys, characters or
  documents to show off a schema feature. Unnamed toys stay unnamed.
- No fenced code block in a story. YAML appears only inside a `fill-in-the-blank` exercise with `layout: code`.
- Every scan and log is about one kind of toy.
- Each story is about as long as Day 19's.

## Exercise rules

- Three or four per day. Each teaches a Gemara idea from that day's story. A reader who followed the story
  should get it right first try: one clearly right answer, no trick wording.
- Do not write find-the-typo or spot-the-invalid-field exercises.
- Options are shown in file order: never put the right answer first.
- Every wrong option and every decoy has its own `hint` that teaches. Every exercise has `correct` text.
- A sort has one axis and about six terms, with no word shared between a term and a section name.
- File names are `<name>-<type>.yaml`. Every `.yaml` in a day's folder other than `index.yaml` must be included
  exactly once by a line `{% include "file.yaml" %}` in the story, or the build fails.
- Audit Log shape, for code exercises: `metadata` (with `mapping-references`), `owner`, `stakeholders`,
  `target`, `summary`, `criteria` (a list of `reference-id`), `results`. A result has `id`, `title`, `type`,
  `description`, `criteria-reference` (`reference-id` plus `entries`, each a `reference-id`), `evidence` (each
  with `id`, `type`, `collected-at`, and `source` holding `reference-id` and optionally `entry-id`) and
  `recommendations` (each with `id`, `text`, `required`). A result's criteria must be one of the declared
  `criteria`, and an evidence source must be a declared mapping reference.

## Each `index.yaml`

Keep `date`, `draft: true`, `authors`, `tags` and `image` as they are. Rewrite `title`, `description` (a story
hook) and `summary` (what the day teaches, plainly). Start the file with a comment block: who wrote it and
when, the day's goal, and a list headed "Made up, change freely" naming every fact you invented (numbers,
lines of lore, who holds what).

## Check and report

From the repo root run `PREVIEW=1 npm run build` and fix what it names until it completes. Run nothing else.

Report back, briefly: the files you wrote or moved, every `# STUB:` and why, every fact you made up, and
anything in this brief that contradicted what you read in the published days.
