# Advent of Gemara: the full calendar

Days 1 to 13 are summarised from the published stories. Days 14 to 24 are the proposal in `README.md`
in this directory, with Eddie's rulings of 2026-12-13 applied, then revised the same day after a critique
(`README.md` has not caught up; see the end). **Proposed** marks every day not yet written.

---

### Prologue (Nov 27, series intro)
- Santa tells Sandabütz, his Christmas Operations Officer, that the EU's Cyber Resilience Act (CRA) may apply to toys the North Pole assembles or magically produces under licence.
- Since September, exploited vulnerabilities must be reported to ENISA within 24 hours, with a full notification within 72. Notices may be needed even after the toys are delivered.
- Santa brings in an outside expert: you.

### Day 1 (Tue): Christmas is Coming
- You fly in by sleigh, going over your Gemara notes: what it is, what it helps with, audits versus evaluations, and policy as a compilation document.
- Santa leads you into Workshop #1 and makes a deal: keep him out of trouble with the Europeans, and he'll show you how Christmas delivery really works.
- You meet Sandabütz ("Sandy"), and the elf biology is explained.
- Sandy quizzes you: what Gemara is, what it's for, how it differs from building or buying tools, and why audits need evidence.
- His two goals: avoid a fine, and convince Santa by Christmas Eve. You also cover why his existing policy can't come first, and the seven layers.

### Day 2 (Wed): Audit Groundwork
- A morning on the lodge porch under the Milky Way. You review a layer-by-layer plan: CRA plus the Concise Guide, OSPS Baseline, a custom risk catalog, Privateer, CI gates, and audits.
- You quiz yourself on the basics. You decide to start the elves at Layer 7, since an internal audit is what Santa needs. Raw audit YAML would scare them off, so you note to show it later in a viewer.
- Lily takes you to the SD building, where you meet the six-elf Software Development team.
- Sandy's three-line handwritten policy is sorted into good and bad parts, and each gap is matched to advice.

### Day 3 (Thu): Designing the Policy
- Porch study covers policy components, the word "evaluation", and definitions versus measurements.
- Amka introduces herself. The team brings a revised five-point policy citing the CRA and the Concise Guide, with scan records and ENISA reporting added.
- You turn it into Gemara with an AI assistant and fill in the blanks.
- The elves object to being called "Human". This leads to author types, why the SD team is the right author, and the pros and cons of metadata.
- Amka mentions that exploring is forbidden, because of something that happened with humans decades ago.

### Day 4 (Fri): What Could Go Wrong
- At the whiteboard you cover the definition of risk (likelihood and impact), and tell risks apart from threats and vulnerabilities.
- Amka pushes back: risk catalogs are for banks, and it's crunch time. The team hints at a terrible past year without Christmas.
- You write only the risks that matter before Christmas (slow compliance, Santa cancelling, and others) and where risk appetite lives.
- You fill in the North Pole Risk Catalog and link it into the policy.
- On the walk home, the sleigh lands towing a shipping container.

### Day 5 (Sat): What Can Wait
- Saturday breakfast by the fire with the whole team, Sandabütz included. The second shift is mentioned and left unexplained.
- Week-one progress is deliberately small. You sort what has to happen before the sleigh leaves from what can wait.
- The policy's `implementation-plan` gets evaluation and enforcement dates.
- Guidance is defined: the CRA is guidance, and so is the CNCF Automated Governance Maturity Model. You test what counts as guidance and add it to the policy.
- The after-Christmas monitoring policy is created as `draft: true`.
- Sandy: "Tomorrow, show me how I'd prove any of it."

### Day 6 (Sun): Promises and Proof
- The policy says patch *every* vulnerability. The CRA's Annex I asks only for no *known exploitable* vulnerabilities, and VEX statements are introduced.
- The gate gets narrower but not weaker. You learn the `Gate` and `Remediation` enforcement types and the `non-compliance` field.
- What the policy alone can't prove to Santa.
- You promise three logs: an Evaluation Log, an Enforcement Log and an Audit Log, and match each to what it proves.

### Day 7 (Mon): One Toy, Opposite Answers
- On the porch you learn the Evaluation Log structure and Gemara's six results.
- Pell and Oda check the talking bear by hand. Pell logs Failed (a font-library vulnerability). Oda logs Passed, filtering on CISA's KEV list.
- Pell's argument: exploited isn't exploitable, and the gate decides, not the scan.
- What Oda's log lost, the fix to her log with a `recommendation`, and what would actually settle the dispute.
- The real problem: nobody wrote down what a scan checks. Tomorrow is a Control Catalog.

### Day 8 (Tue): What Good Looks Like
- Every evaluation rests on policy, controls and guidance, whether anyone wrote them down or not.
- Why write a Control Catalog instead of putting the rules straight into a scanner. The definition of a control objective. Whether a control is a policy without the dates (it isn't). Controls versus policy. What makes a requirement testable.
- The first catalog: NP-VULN-01 (scan and gate) and NP-INV-01 (inventory), each tied to CRA clauses, plus applicability groups.
- The policy imports the catalog and gets an assessment plan.
- Both elves were partly right. Oda starts reading the font library's source.

### Day 9 (Wed): Exploring
- Optional walk with Lily: the crashed sleigh, stargazing, and why the stakes are high. Her shift missed Christmas once. An optional branch on elf biology explains that elves need interaction with humans, and gift-planning counts.
- The team writes a Guidance Catalog for December (NPG-01 to 09) to replace the maturity model. You cut five items that aren't needed until after Christmas.
- Scanners bring their own controls. The team writes a Capability Catalog for its own services, then a Threat Catalog (seven threats).
- Oda takes the rubber-stamp VEX threat: apply upstream VEX automatically, and require a second elf on any VEX statement the team writes. Threats are matched to controls.

### Day 10 (Thu): Policy Review
- Recap: all the artifacts on the seven layers, and each artifact matched to its purpose.
- The SD Process Control Catalog is finished (intake, response, VEX, records, workload).
- One requirement asking for two things is split, creating NP-VULN-01.03.
- The policy is revised: new guidance, both catalogs imported, KEV patched first, and the exploitable risk listed as mitigated.
- Assessment plans are sorted into Manual and Automated. Constraints are added: one day to respond, one hour a day per elf.
- The policy is locked: 12 automated checks and 2 manual. Oda's VEX statement for the bear is signed by Pell.

### Day 11 (Fri): Choosing Evaluation Tools
- The policy is framed by the door, and nothing runs the automated checks yet. The hour-a-day limit has been blown all week.
- Optional: Pell runs Trivy and Grype with Oda's VEX file. Both work, but neither says anything about requirements, and both accept a VEX file without checking for the second signature.
- The team keeps both scanners. Amka pencils in a note for the next policy revision (each scanner named as an `executor`).
- Nearly every requirement is about one toy. A sentence scramble covers what a Privateer plugin does, and you sketch what it reads.
- The team decides to write one small plugin. Amka asks Pell to log his hours.

### Day 12 (Sat): The First Machine-Written Log
- Pell built the plugin overnight. You cover its six parts and the three he had to write.
- Pell's steps are sorted into fetching data and asking a question. The loader gathers everything up front.
- One Evaluation Log per catalog: Monday's Failed versus today's Passed for the same bear, and why both are right.
- Oda pulls her VEX statement to see the plugin fail, and you see where the steps stop.
- The second log's top-level result is Needs Review, because the VEX reason needs a human. The logs don't decide whether the bear goes.

### Day 13 (Sun): What Stops a Bad Delivery
- Sandy asks where the promised Enforcement Log is. The team enforces in its CI pipeline instead, and the run history is the record. Amka pencils in a second note: the gate goes from Manual to Automated.
- A config lists targets, one entry per toy.
- The bear's run goes red. The exit code can't tell a failure from an open question; the log's top-level result can.
- The team's rule: Failed, Needs Review and Unknown stop the run; Passed, Not Applicable and Not Run go on. This is the six-result match.
- Pell approves the run. The bear is the first toy cleared for Distribution. "How many are left?" "All of them."

---

### Day 14 (Mon): Each Component, Once
- Santa wakes you and shows you the toys held back in a final assembly workshop. He explains his own bargain and the elves' small Christmas (reduced deliveries after the licensing incident).
- Amka's arithmetic: 300,000 toys waiting, about a thousand kinds, a quarter of an hour each, which is half of every elf's day until the sleigh. The hour-a-day limit is not mentioned (Eddie, 2026-12-14: it's worn out).
- The quarter hour is an elf reading a finding, and the same components sit in many toys. You introduce the asset inventory in plain words: the list of things the team answers for, where every check's target comes from. The team designs theirs as a standalone bill of materials registry (the registry is the inventory, one thing). Its targets are the toys; under each is a bill of materials for every component at every level, mostly to be written by the pipeline. How it is built is left to Day 15.
- **Asset inventory versus system of record** (Eddie, 2026-12-14): the registry is the inventory and holds only bills of materials. Evaluation Logs live in the Gemara system of record, the record store, with the reports they cite. A log's `target` is the only link.
- The scanners still scan each toy whole (seconds); what's done once is an elf reading a finding, and the registry says which other toys carry that component. Each toy's reports are filed in the record store; a toy whose reports are older than a day is scanned again. No shared or per-component reports (Eddie, 2026-12-14: a scan covers one toy's artifact).
- Each toy still gets its own Evaluation Logs. Their evidence now cites the toy's stored report by `source`: reference-id, coordinate and digest.
- Exercises: a sort of six questions between the inventory and the record store, the evidence item in the bear's log, what the tablet's log will hold for the same report, and a true/false on what a digest shows.
- First published as "Checks in the Repos" (a `software-repos` applicability group). Eddie threw that out the same day; the repo check is gone from the series.

### Day 15 (Tue): The Inventory Sweep
- **Written 2026-12-14, kept simple** (one lesson, three exercises); `day-15/index.yaml` is the source of truth and lists what was made up. As written: the team runs an existing open source registry; the first sweep covers 974 toys against 1,012 on the assembly orders, so 38 got no log at all; the registry's toys are then loaded from the assembly orders and the 38 come back `Failed` on NP-INV-01.01; 60 components have a finding, in 187 toys; **225 red**. Exercises: what the sweep wrote for a missing toy, the snow globe's log, and a four-step trace from the log to the risk appetite. Not used from the proposal below: the targets config exercise, the build-or-buy sort, the older-toy question, the control-to-threat step.
- The bear is the only toy that has been through the pipeline (Day 13). Every other finished toy is waiting for Distribution and has never been checked.
- **Opens with the build decision** (Eddie, 2026-12-14). Day 14 agreed how the registry will be used (which questions go to it, which go to the record store) and left how it's built to today. The team decides together; the parked build-or-buy sort may fit here. Then the registry is built.
- Day 14 designed a registry of every bill of materials. Each toy's reports are filed in the record store. Amka's open question from Day 14: how many different components, and how many with a finding.
- **The inventory lesson lands here** (Eddie, 2026-12-14; Day 14 only observes the need). The sweep can only write a log for a toy the registry lists, so a toy with no bill of materials on file doesn't come back Failed; it doesn't come back at all. Coverage is never wider than the list of targets. The second list to compare against is Amka's thousand: the unique toys with digital elements waiting to be packed (Eddie). Proposed, not ruled: the registry holds fewer toys than that.
- One sweep runs over the registry and gives every toy a log.
- Depth is the registry's job, not the scanners' (Eddie, 2026-12-14): it holds a bill of materials for every transitive dependency, mostly written by the North Pole's CI/CD, so the sweep reaches every level by reading the registry. No need to check what Trivy and Grype do with nested files.
- The sweep ends with a count of red toys. That number is the answer to Day 13's "All of them", and it comes back on Days 18, 22 and 24.
- Oda picks one red result and you trace it up: log, requirement, control, threat, risk, appetite.
- This answers Day 4's inventory risk.
- Exercises: a targets config for the registry, matching each link in the chain to its field, which risk a failed NP-INV-01.01 points at, and what the sweep writes for an older toy.

### Days 16 to 24: first drafts (2026-12-15)

Drafted by Claude on 2026-12-15, all `draft: true`, prose as placeholder beats. Each `day-N/index.yaml` is the
source of truth and lists what was made up. Eddie's rulings of 2026-12-15 that changed the plan:

- **Day 17 is the VEX second read**, not the weekly review of hours (the hour-a-day limit is worn out). The
  hand-written Evaluation Log is Oda's read of the story tablet's VEX statement (NP-RESP-02.02, `Failed`).
- **Day 22's Finding is the thirty-eight toys** with no bill of materials (Day 15), not the broken hour limit.
- **Santa reads the audit on Day 23.** Day 24 is a celebratory recap ("we would not want to do final checks
  literally while trying to leave").
- **Confirmed the same day:** the calver reading below, the sample audit's result retyped `Observation` to `Gap`
  (the puzzle file's bad value is now `Gaps`), and four kinds of toy held back at the end.
- **The four audit result types** use the draft meanings in `README.md`.
- **Versions are calendar versions** ("just use calver"). Day 10's policy is
  `2026.12.10` after the fact, Day 18's revision is `2026.12.18`.
- ~~**Day 18 writes only the monitoring policy**~~ (Eddie, 2026-12-18 early; reversed the same morning):
  the gate policy is revised on Day 18 as `2026.12.18` after all, and Day 21 keeps citing that version.
- **Day 18 excludes intake speed** (Eddie, 2026-12-18). Nothing checks NP-INTAKE-02.01, so Amka removes its
  plan and lists the requirement under `sd-process-controls`' `exclusions`, with a note to revisit after
  Christmas. Day 22's Gap (intake speed never checked) no longer fits as written.

| Day | Title | Goal | Exercises |
| --- | --- | --- | --- |
| 16 (Wed) | Where the Records Live | The records need a real home; the team buys Purser. Inline `payload`, one evidence id per item. | build-or-buy sort, inline or source (code), shared evidence id, what the store searches for |
| 17 (Thu) | The Second Read | A manual check is logged in the same shape as a machine's. | why not Needs Review, Oda's log (code), same schema true/false |
| 18 (Fri) | Two Policies (retitle) | The gate policy's revision (version, executors, intake speed excluded); the monitoring policy swaps Gate for Remediation. | the revision (code), why a version, plans are optional (true/false), the exclusion (code), monitoring policy (code) |
| 19 (Sat) | Reading an Audit | How to read an Audit Log. | five parts, four result types, what marks a fix required |
| 20 (Sun) | Who Writes the Audit | Who owns the audit. The rejected-audit exercises were dropped (Eddie, 2026-12-19: trivial). | owner and stakeholders (code) |
| 21 (Mon) | Criteria and Evidence | Criteria versus evidence; evidence need not be Gemara. The scare: still 96 red, two days. | criteria/evidence sort, pipeline-run evidence (code), `entry-id` |
| 22 (Tue) | Writing the Results | Evidence becomes four typed results; the finding stays. | facts to types, one full result (code), delete the finding?, summary scramble |
| 23 (Wed) | Santa Reads the Audit | Every question Santa asks is answered one layer down. | questions to documents, `non-compliance` for the red toys, what a clean audit claims |
| 24 (Thu) | Christmas Eve | Celebratory recap; the monitoring policy takes over; Santa's promise (Eddie's to write). | which document did which job (table), ending `choice` |

The red count across the drafts (all made up): 225 (Day 15), 171, 96 (Friday, and still 96 on Monday: flat over the weekend, Eddie 2026-12-18), 79. Seventy-nine kinds of toy stay off the sleigh (Eddie, 2026-12-22; it was 4): 96, less 12 that got their bills of materials, less the five popular ones.

### Days 22 to 24 reshaped (Eddie, 2026-12-19)

Not built yet; the `day-22` to `day-24` drafts still follow the table above.

- **Days 22 and 23 are focused reviews**, with the reader as the auditor (Day 20's `owner`).
  **Day 22, design:** read the catalogs and the policy, each judged against the layer it cites (controls against
  threats and guidance, policy against risks). **Day 23, operation:** read the logs and evidence against the
  policy, then write the results and the summary (the old Day 22's exercises land here).
- **Santa reads the audit on the 24th.** This reverses the 2026-12-15 ruling. The old Day 23's exercises move
  to Day 24, where the questions-to-documents match and the recap table overlap: keep one.
- **Faults come only from what is published.** No planted flaws, no new artifacts. Eddie's picks, 2026-12-19, from a
  sweep of Days 3 to 18:
  - **Day 22, all four:**
    - The Intake bottleneck threat (NP-THR-02) is answered by NP-INTAKE-02, whose only requirement the policy
      has excluded since Day 18; only NP-TIME-01 still names that threat. This replaces the broken Gap.
    - NP-REC-02 and NP-TIME-01 answer threats but follow no guidance (Day 10 says so itself, and that Gemara
      allows it).
    - `slow-compliance` is still under `risks.mitigated` (Day 10's policy). Checked: what is left to mitigate it
      is NP-TIME-01 and the automated plans (NPG-04); the maturity model went on Day 10 and NP-INTAKE-02.01 on
      Day 18. Likely one result with the intake item, not two.
    - Applicability. Checked, and narrower than first described: `sd-process-controls` names its group
      `digital-toys` but titles it "Any process building or assembling toys with Digital Elements", and
      `north-pole-controls` uses the same id for "Toys with Digital Elements". The id says toys, the group is
      processes, and NP-TIME-01.01 and NP-INTAKE-02.01 are not checked per toy (Day 11's notes).
  - **Day 23, the three already drafted and no more:** the thirty-eight toys (Finding), every toy has a log
    (Strength), pipeline history in place of an Enforcement Log (Observation).
  - Not picked: Day 7's logs citing the policy as a control, Day 12's evidence without a `digest`, the gate's
    `Manual` mode lagging the pipeline from Day 13 to Day 18.
  - Result types (Eddie, 2026-12-19, evening): the intake item with `slow-compliance` is one **Gap**; the
    controls with no guidance are an **Observation**; the applicability naming item is **dropped**.

### The false win and the remediation (Eddie, 2026-12-19, evening)

Not built yet. Eddie writes the prose.

- **Day 20, the false win.** The board counts kinds of toy, so 96 of 1,012 looks nearly done. When the reader
  starts the audit and counts by child, about five very popular toys, all with software, turn out to be the
  main gift of about half the world's children, and all five are among the red kinds, pulled for unpatched
  vulnerabilities. Counted by child, not by toy (Eddie): the delivery is for every child in the world and
  includes toys with no software (nerf, trading cards, dolls), so Day 14's 300,000 can't be half of it. The
  elves' stake is energy: half the deliveries means half the energy to share next year.
- **"The sleigh" is figurative** (Eddie). There are several sleighs; the stories keep the singular, and a later
  day reveals it. Not written.
- **The remediation is a fork with the fix in it**, done by SD, and the audit records that it was done.
  Published hooks: the story tablet's VEX statement did not hold up on Day 17 and it tops Pell's list; its font
  library has no upstream patch (Day 10's VEX was the stand-in) and is in twenty-seven toys with a screen.
- Open, Claude's notes: #AuditLog has no remediation field (Gemara main, 93f27b5), so "recorded in the audit"
  means a result whose evidence cites the fixed build's passing Evaluation Log; its result type is not ruled.
  Day 15's published line has Amka call 225 kinds "about 10% of the total Christmas delivery"; Day 20's catch
  is that she was counting kinds, not what each kind is worth to the delivery. The other four toys are unnamed.
- The red count falls Monday to Wednesday (96 flat until Monday, 79 on the 24th); the numbers between are not
  ruled and only need to stay high enough that it is not a win too early.
- Not wanted (Eddie): a beat about the reader having helped write the artifacts now under review.
- **The thirty-eight toys are an Observation, not a Finding** (Eddie, 2026-12-22): nothing had shipped and it was fixed, so
  no requirement was broken. The audit has no Finding.

---

Still open:

- Day 12's ending no longer mentions the sheet of hours (Eddie, 2026-12-15). Its setup is still there: Day 11's
  "write down the hours", and Day 12's Amka asking for the sheet and tucking it away.
- Day 16's sort has three bins and seven terms, over the house limit for sorts.
- Day 17: how Privateer steps can read an earlier, hand-written log from the record store is unchecked.
- Day 18: CRA Article 14's deadlines against the regulation text.
- Day 22 after the intake exclusion: its Gap is "nothing has ever checked intake speed, the team saw it on
  Day 18" (`results-to-types-match-pairs.yaml`, `index.yaml` line 40's recommendation). The requirement is now
  excluded, so the Gap, its recommendation and the match pair need rewriting (or a different Gap).
- None of the new Gemara YAML in the exercises has been through `cue vet`.
- `README.md` in this directory still has the old order and none of the changes above.
