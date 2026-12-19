# Advent of Gemara, Days 14 to 24: exercises and plot points

Outline only (2026-12-13). Nothing here is built: directories starting with `_` are not loaded as days.
Each day has one goal, a few bare plot points, and its exercises. The plot points are the minimum the
exercises need; the fun prose goes between them.

Rules this outline follows: every exercise teaches a piece of Gemara, every incident is one the story
already contains (no new toys or mishaps), and no day criticises Gemara, Privateer or the scanners.

**Check before writing** marks a fact I have not confirmed. Schema facts were read from Gemara `main`
on 2026-12-13.

## The arc

| Day | Date | Goal in one sentence | Where |
| --- | --- | --- | --- |
| 14 | Mon 14 | The same Control Catalog is checked earlier, in the software repos, and applicability groups say which requirements apply there. | SD building |
| 15 | Tue 15 | One sweep over the registry gives every toy a log, and any result can be traced up through the layers to a risk. | SD building |
| 16 | Wed 16 | A log points at its evidence, and the records need a real home (build or buy). | SD building |
| 17 | Thu 17 | A manual check is logged in the same shape as a machine's, and the first real `Failed` gets a recommendation. | SD building |
| 18 | Fri 18 | A locked artifact changes by version, and logs answer to the version in force. | SD building |
| 19 | Sat 19 | How to read an Audit Log. | Fire, Sandabütz |
| 20 | Sun 20 | The rules an Audit Log must pass, and who owns the audit. | Fire, Sandabütz |
| 21 | Mon 21 | The after-Christmas policy leaves draft: remediation in place of a gate, and the CRA's reporting clock. | SD building |
| 22 | Tue 22 | An audit's criteria and its evidence are different things, and evidence need not be Gemara. | SD building |
| 23 | Wed 23 | What the evidence shows becomes audit results, each with a type and a recommendation. | SD building |
| 24 | Thu 24 | Santa reads the audit; every question he asks is answered by one layer. | Manager's office |

Threads this closes: Eddie's Day 14/15 plan (repo pre-checks, registry sweep), the parked build-or-buy
sort, Pell's sheet of hours and Amka's weekly review, Amka's two pencilled policy notes, the audit-log
puzzle taken off Day 2, Day 2's note to show audits with a viewer, Day 5's draft policy, Day 6's three
logs, Lily's shift, and Santa's promise from Day 1.

Left out on purpose: Mapping Documents, the Lexicon, Principle and Vector Catalogs, Darnit, and the
Enforcement Log (Day 13 ruled it out). None of them serves the Christmas Eve audit.

---

## Day 14 (Mon): checks in the repos

**Superseded 2026-12-14.** Eddie threw this day out after it went live; see `calendar.md` and the notes in
`day-14/index.yaml`. Don't build on the repo check or the `software-repos` group.

**Goal:** the same Control Catalog is checked earlier, in the software repos, and applicability groups
say which requirements apply there.

Plot points:

- Monday's pipeline holds a run of toys at Distribution. Each one is red for a finding that was already
  there when the code was written, weeks ago.
- Pell: run the same plugin in the repos where the toy software is written, so the elf who wrote it is
  the one who's called.
- Not every requirement fits a repo (there is no toy yet, so no toy records). The catalog gets a second
  applicability group, and each requirement lists the groups it applies to.
- The repo's log shows `Not Applicable` for toy-only requirements. Day 13's rule already lets that go on.
- The gate at Distribution stays. The repo check is earlier, not instead.

Exercises:

1. `multiple-choice`: where does a catalog say which requirements apply to which kind of target?
   (`applicability-groups` in metadata, `applicability` on each requirement; recalls Day 8.)
2. `fill-in-the-blank`, `layout: code`: add a `software-repos` group to the North Pole Control Catalog
   and fill the `applicability` lists on three requirements.
3. `multiple-select`: which requirements can be checked before a toy exists? Options are the
   requirement texts themselves, so the wording decides it.
4. `fill-in-the-blank`, `layout: code`: the head of a repo's Evaluation Log: the `target`, and one
   requirement whose result is `Not Applicable`.
5. `true-false`: a repo that passes lets its toy skip the gate. (False: the policy's plan still says
   every toy, before Distribution.)

**Check before writing:** how Privateer's config narrows a run by applicability group
(`policy.applicability`, Day 12's notes), and what it writes for a requirement outside the group.

## Day 15 (Tue): the registry sweep

**Goal:** one sweep over the registry gives every toy a log, and any result can be traced up through
the layers to a risk.

Plot points:

- Toys that reached Distribution before Sunday never went through the pipeline. The master registry
  holds a bill of materials for every one of them.
- The sweep: one run, the registry as the list of targets (Day 13's config, generated).
- Some components carry a bill of materials of their own. The sweep is where the team finds out how
  deep its scanners look.
- Oda picks one red result and asks why it matters. You walk it up: log, requirement, control, threat,
  risk, appetite.
- This is the inventory risk from Day 4 being answered: every toy, on record, before it leaves.

Exercises:

1. `fill-in-the-blank`, `layout: code`: a targets config with two registry entries (extends Day 13's
   exercise by one step, not a repeat).
2. `match-pairs`: each link in the chain to the field that makes it: log to requirement
   (`requirement.entry-id`), control to threat (`threats`), control to guideline (`guidelines`), policy
   to risk (`risks.mitigated`), risk to appetite (its `group`).
3. `multiple-choice`: one result, NP-INV-01.01 `Failed` for a toy. Which risk in the policy is this?
   (`incomplete-inventory`.)
4. `multiple-choice`: what does the sweep write for a toy packed last week? (The same per-catalog
   Evaluation Logs as any toy; the target is the toy, whenever it's checked.)

**Check before writing:** what Trivy and Grype do with a component that has its own bill of materials
(Day 13's open note). The third plot point and nothing else depends on it; drop it if the answer is dull.

## Day 16 (Wed): where the records live

**Goal:** a log points at its evidence, and the records need a real home.

Plot points:

- The sweep left thousands of logs in Pell's shared folder. Sandabütz asks for the bear's and nobody
  finds it quickly. NP-REC-01.01 (searchable store) is the team's own requirement.
- The parked build-or-buy scene, as written in `_parked/build-or-buy/README.md`.
- The scanner reports are too big to paste into a log. A log carries small evidence inline and points
  at large evidence where it lives, with a digest so a reader knows it's the same file.
- A log doesn't vouch for its evidence. It only makes the trail followable: where the file is, and which bytes.
- Decision on build or buy: Eddie's call (see open questions).

Exercises:

1. `sort`: the parked `build-or-buy-sort.yaml`, unchanged.
2. `multiple-choice`: a 4 MB scanner report. Inline `payload`, or `source`? (Source, with a digest.)
3. `fill-in-the-blank`, `layout: code`: one evidence item on an assessment: `id`, `type`,
   `collected-at`, `source.reference-id`, `source.digest`.
4. `true-false`: the digest shows that a scanner report is correct. (False: it pins the bytes, not what they
   say; validating the log against the schema checks only that the source is declared and the digest well formed.)
5. `multiple-choice`: two assessments rest on the same report. How does the log say so? (The same
   evidence `id` in both lists; one id names one item.)

**Check before writing:** the exact evidence fields an assessment log accepts in the released spec that
`vet-advent.sh` pins (`@latest`), since evidence changed recently on `main`.

## Day 17 (Thu): the weekly review

**Goal:** a manual check is logged in the same shape as a machine's, and the first real `Failed` gets a
recommendation.

Plot points:

- One week since the policy locked. Amka unfolds Pell's sheet of hours from Saturday.
- Pell's night on the plugin is far over the hour-a-day limit. Everyone knows why.
- Amka writes the log by hand anyway: NP-TIME-01.01, `Failed`. The target is the SD team's process,
  not a toy.
- Pell asks whether it could say `Not Run` this once. Oda, who lost that argument on Day 7, answers.
- The log ends with a recommendation. No pipeline goes red: this check gates no toy.

Exercises:

1. `multiple-choice`: what is this log's `target`? (The team's process; every log so far named a toy.)
2. `fill-in-the-blank`, `layout: code`: Amka's log: author `type`, the requirement's `entry-id`,
   `result`, `message`, `recommendation`.
3. `multiple-choice`: why not `Not Run`? (The check ran and the limit was broken; `Not Run` means it
   was skipped. Each wrong option's hint answers that option.)
4. `match-pairs`: what stays the same between Amka's log and Pell's plugin log, and what differs:
   author type, steps, requirement reference, result vocabulary.

Note: exercise 4 is the weakest; cut it if three is enough for a Thursday.

## Day 18 (Fri): the policy, version 1.1

**Goal:** a locked artifact changes by version, and logs answer to the version in force.

Plot points:

- Amka's pencil notes come due: the second required scanner, each method naming its `executor`
  (Day 11); the gate's mode, `Manual` to `Automated` (Day 13); plus this week's repo check.
- The policy gets a `version` and a new `date`. The framed scrolls by the door are replaced.
- Pell: do last week's logs still count? They answer to 1.0.0, and say so.
- Friday ends with the SD team's part done. What's left is the audit.

Exercises:

1. `fill-in-the-blank`, `layout: code`: the revision: `version`, `date`, the gate's `mode`, and an
   `executor` on each of two evaluation methods.
2. `multiple-choice`: the bear's log was written under 1.0.0. What makes that readable later? (A
   reference carries the `version` of what it cites.)
3. `match-pairs`: each of the week's changes to the artifact it edits: new applicability group
   (Control Catalog), gate mode (Policy), second scanner required (Policy), a new plugin step (neither).
4. `true-false`: changing the policy changes the logs already written. (False.)

**Check before writing:** the `#Actor` fields an `executor` needs, and whether a second required method
on a plan vets against the released spec.

## Day 19 (Sat): reading an audit

**Goal:** how to read an Audit Log.

Plot points:

- By the fire. Sandabütz: five days. "What exactly do I hand Santa?"
- You don't start with theirs. You show a finished audit of somebody else's project
  (`public/advent-of-gemara/audit.yaml`), in a viewer and not as raw YAML, as you promised yourself on
  Day 2.
- An audit is someone's opinion over many data points: a summary, the criteria it was held to, results,
  the evidence under each, and recommendations.
- Sandabütz finds the result that must be fixed without help. He's pleased with himself.

Exercises:

1. `match-pairs`: the five parts of an Audit Log to what each holds.
2. `multiple-choice`: evaluation or audit? Four descriptions, one is an audit (Day 1's notes).
3. `match-pairs`: the four result types (`Gap`, `Finding`, `Observation`, `Strength`) to a one-line
   meaning.
4. `multiple-choice`: in the sample, which result must be acted on? (The one whose recommendation says
   `required: true`.)

**Check before writing:** the spec lists the four result types but does not define them. Exercise 3
needs definitions Eddie is willing to publish, or it goes.

## Day 20 (Sun): the rejected audit

**Goal:** the rules an Audit Log must pass, and who owns the audit.

Plot points:

- Oda doesn't trust a format she's only seen pass (Day 12). You hand her the rejected one.
- `public/advent-of-gemara/rejected-audit.yaml` has four faults: a result type that isn't one of the
  four, a `required` that isn't true or false, a result citing criteria the audit never declared, and
  two results sharing an id.
- Sandabütz: so who writes ours? The audit names its owner the way the policy did on Day 10.
- The auditor is named (see open questions).

Exercises:

1. `multiple-select`: which four lines does the schema reject? (The puzzle, with decoys that are odd
   but valid.)
2. `fill-in-the-blank`, `layout: code`: make the four fixes.
3. `multiple-choice`: why must a result cite declared criteria? (A result is a judgment against
   something; the criteria list says against what.)
4. `fill-in-the-blank`, `layout: code`: `owner` and `stakeholders` for the North Pole audit, in the
   shape Day 10's policy used.

## Day 21 (Mon): after the sleigh

**Goal:** the after-Christmas policy leaves draft: remediation in place of a gate, and the CRA's
reporting clock.

Plot points:

- Day 5's second policy is still `draft: true`. It takes over on the 25th, so it has to be real by then.
- A delivered toy can't be held back. The gate becomes a `Remediation` (Day 6 named both).
- Tuesday's sweep becomes a daily job over delivered toys. A new vulnerability in January meets the
  inventory, and the inventory says which toys.
- The reporting clock from the series intro: 24 hours, then 72.
- After Christmas this is Lily's team's work: they go to second shift (Day 9).

Exercises:

1. `multiple-choice`: a toy is under a tree in Lyon. `Gate` or `Remediation`?
2. `fill-in-the-blank`, `layout: code`: the monitoring policy: `draft` gone, the timeline's `start`,
   the enforcement method's `type`, a daily `frequency`, `non-compliance`.
3. `fill-in-the-blank`, `layout: paragraph`: the reporting rule: early warning within 24 hours, full
   notification within 72, through ENISA's Single Reporting Platform.
4. `multiple-choice`: a vulnerability is published in January. Which record says which delivered toys
   carry it? (The bills of materials in the registry; the risk is `incomplete-inventory`.)

**Check before writing:** the CRA's reporting deadlines against the regulation text (the intro states
them; Article 14 has a third, later deadline that the day should not contradict).

## Day 22 (Tue): criteria and evidence

**Goal:** an audit's criteria and its evidence are different things, and evidence need not be Gemara.

Plot points:

- Two days out. The auditor starts collecting.
- Criteria: what the team said it would do. Policy 1.1 and the two Control Catalogs.
- Evidence: what shows it was done. Evaluation Logs, Amka's review log, and the pipeline's run history.
- The run history isn't a Gemara artifact, and it doesn't need to be. Day 13's choice holds up: evidence
  takes any type, as long as its source is declared.

Exercises:

1. `sort`, two bins (Criteria, Evidence), six terms: the artifacts above. One axis, no shared words.
2. `fill-in-the-blank`, `layout: code`: an evidence item for one pipeline run: a free-text `type`, a
   `source.reference-id` declared in `mapping-references`, a `download-url`.
3. `multiple-choice`: evidence for the bear's Evaluation Log uses `entry-id`; the pipeline run's can't.
   Why? (`entry-id` points inside a Gemara artifact.)
4. `multiple-choice`: an evidence source that isn't in `mapping-references`. What happens? (The audit
   doesn't validate: a reader couldn't follow it.)

## Day 23 (Wed): writing the results

**Goal:** what the evidence shows becomes audit results, each with a type and a recommendation.

Plot points:

- The auditor goes down the evidence. Every result comes from something that already happened:
  - every toy has a pipeline run and a log (a strength);
  - the hour-a-day limit failed in week one (a finding, from Day 17);
  - intake's one-day promise, NP-INTAKE-02.01, was left "with the team" on Day 11 and never checked
    (a gap);
  - the gate is recorded in pipeline history, not an Enforcement Log (an observation).
- Sandabütz wants the finding gone before Santa sees it. It stays. An audit with a finding can still
  support a yes.
- The summary gets written last.

Exercises:

1. `match-pairs`: the four facts above to their result type.
2. `fill-in-the-blank`, `layout: code`: one complete result: `id`, `type`, `criteria-reference`,
   `evidence`, a recommendation with `required`.
3. `multiple-choice`: Sandabütz asks to delete the finding. What does the auditor do?
4. `sentence-scramble`: the audit's `summary`, one sentence.

**Check before writing:** same as Day 19, the four types need agreed meanings. Also confirm that the
story has not checked NP-INTAKE-02.01 by then; if Days 14 to 18 pick it up, the gap needs another source.

## Day 24 (Thu): Christmas Eve

**Goal:** Santa reads the audit; every question he asks is answered by one layer.

Plot points:

- The manager's office, or the balcony over Workshop #1. Santa reads the first page: the summary.
- He asks questions. Each answer is one step down: the result, its evidence, the log, the requirement,
  the control, the guidance, the law.
- He asks about the finding. Sandabütz answers it himself.
- The decision. The sleigh. At midnight the December policy's timelines end and the monitoring policy
  takes over.
- Santa keeps Day 1's promise (Eddie's to write).

Exercises:

1. `match-pairs`: seven of Santa's questions to the artifact that answers each, one per layer.
2. `fill-in-the-blank`, `layout: table`: the seven layers and their artifacts, for the last time.
3. `multiple-choice`: does a clean audit mean no toy has a vulnerability? (No: it's a scoped opinion
   that the policy was followed.)
4. `choice`: ask Santa for the secret now, or after the sleigh is back? (A branch for the ending prose.)

---

## Rulings (Eddie, 2026-12-13)

- **The auditor is the reader.** Days 20, 22 and 23 are written with "you" writing the Audit Log.
- **Build or buy (Day 16): the team buys** a Gemara-native record store. The parked prose's "Not today"
  ending is replaced by the decision.
- **Audit result types:** drafted below for Eddie to correct before Days 19 and 23 are written.
- No day is built until Eddie has reviewed this outline.

## Draft meanings for the four audit result types (not ruled)

The spec lists the types without defining them. These follow common audit usage:

- `Strength`: the criteria are met, and the evidence shows it clearly.
- `Observation`: something worth noting that doesn't break the criteria.
- `Finding`: the evidence shows the criteria were not met.
- `Gap`: the evidence can't show whether the criteria were met (a check ran and couldn't see, or nothing
  checks this). Reworded by Eddie, 2026-12-18.

## Still open

- Day 23's gap depends on NP-INTAKE-02.01 staying unchecked through Day 18.
