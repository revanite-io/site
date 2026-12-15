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

### Day 16 (Wed): Where the Records Live (proposed)
- Thousands of logs sit in a shared folder, and nobody can find the bear's. The team's own NP-REC-01.01 requires a searchable store.
- Day 10 planned a daily check that every record can be found in the record store. The story has to say who was meant to run it.
- Build or buy is a new scene for readers: the parked one was never published. The team **buys** a Gemara-native record store.
- **The store is named: Purser by Revanite** (Eddie, 2026-12-15). The story has to give the reason, so it doesn't read as an ad after Day 15 ran an open source registry: Purser comes from the creator of Gemara, and the open source community doesn't maintain a free system of record, because that codebase is too much to keep up alongside the open source projects it already offers. The free (not open source) grc.store has the same backing and is also run privately to keep costs down. The parked sort's rule still holds: the Revanite option is never a challenge's answer.
- Evidence by source and digest, and that a digest pins the bytes without vouching for what they say, were taught on Day 14. What is left here is inline `payload` for small items.
- Exercises: the parked build-or-buy sort, inline versus source for a 4 MB report, and one evidence id shared by two assessments. (Writing an evidence item and the true/false on whether a digest shows a report is correct moved to Day 14.)

### Day 17 (Thu): The Weekly Review (proposed)
- Amka unfolds Pell's sheet of hours. His all-nighter blew the hour-a-day limit. (Day 14 no longer has him build the registry overnight.)
- She writes a hand-made Evaluation Log: NP-TIME-01.01, Failed. Its target is the team's process, not a toy.
- Pell asks for Not Run. Oda explains why not.
- A recommendation is added. Nothing goes red, because this check gates no toy.
- Exercises: what the log's target is, filling in Amka's log, why it isn't Not Run, and what's the same and different from a plugin log (this last one is optional).

### Day 18 (Fri): Policy 1.1 and After the Sleigh (proposed)
- Amka's two pencilled notes go in: both scanners named as executors, and the gate becomes Automated.
- Naming executors shows that the intake check (NP-INTAKE-02.01, Automated and daily since Day 10) has none. The team sees it and leaves it for after Christmas. This sets up Day 22's gap in plain sight.
- The Day 10 policy never carried a `version`. The revision adds one, and the team has to say what last week's logs answer to (needs Eddie's ruling, see below).
- Day 5's draft monitoring policy has to be real by the 25th, so it is finished in the same sitting.
- A delivered toy can't be held back, so the Gate becomes a Remediation. The sweep becomes a daily job over delivered toys.
- The CRA reporting clock: 24 hours, then 72 (Article 14 to be checked first).
- After Christmas this is Lily's team's work, on second shift.
- The red count is lower than Tuesday's, and not zero.
- The policy work is done. What remains is the red toys and the audit.
- Exercises (five kept from the two merged days): filling in the revision, how a version keeps old logs readable, Gate or Remediation, filling in the monitoring policy, and which record shows which delivered toys a January vulnerability affects. Dropped: matching each change to its artifact, the true/false on whether old logs change, and the reporting rule.

### Day 19 (Sat): Reading an Audit (proposed)
- By the fire, Sandy asks what exactly he hands Santa.
- You show a finished sample audit of another project in a viewer, keeping Day 2's promise to yourself.
- The parts of an audit: summary, criteria, results, evidence and recommendations. Criteria and evidence are named here and taught on Day 21. Sandy spots the required fix himself.
- The four result types are taught here, once. Day 22 only applies them.
- Exercises: matching the five parts, evaluation versus audit, the four result types (needs Eddie's ruling on their meanings), and which result must be acted on.

### Day 20 (Sun): The Rejected Audit (proposed)
- Oda wants to see one fail. You hand her the rejected-audit puzzle file, which has four schema faults.
- The file also has a recommendation with no `id` (line 80), which reads as a fifth fault. Give it an id before this day is written.
- Who owns the audit: you, the reader, are the auditor.
- Exercises: spot the four faults, fix them, why results must cite declared criteria, and `owner` and `stakeholders` for the North Pole audit.

### Day 21 (Mon): Criteria and Evidence (proposed)
- You start collecting for the audit.
- **The scare: three days left.** Laying the evidence out by toy shows which toys still have no green pipeline run. The red count isn't zero, the audit isn't written, and Santa decides on Thursday.
- Sandy says what a no from Santa means. It is the "Santa cancels" risk the team wrote down on Day 4, and by now the reader knows from Day 14 what a year without Christmas did to the elves. The fine is the other half: a toy that leaves red is the thing the CRA punishes.
- Nothing new goes wrong here. The scare is the list of what is left, set against the calendar.
- Criteria: Policy 1.1 and the two Control Catalogs.
- Evidence: the Evaluation Logs, Amka's review log, and the pipeline's run history. The run history isn't Gemara, and doesn't need to be.
- Exercises: a two-bin sort of criteria and evidence, an evidence item for one pipeline run, why `entry-id` only works for Gemara artifacts, and what happens with an undeclared source.

### Day 22 (Tue): Writing the Results (proposed)
- Four results, all from events already in the story:
  - every toy has a log, and no toy reaches Distribution without a green pipeline run (Strength);
  - the hour-a-day limit was broken (Finding);
  - intake's one-day promise was never checked, as the team saw on Day 18 (Gap);
  - the gate is recorded in pipeline history (Observation).
- Sandy wants the finding removed, and it stays. An audit with a finding can still support a yes.
- The summary is written last, and states the red count as of today.
- Exercises: matching facts to result types, one full result, what to do when asked to delete a finding, and a sentence scramble of the summary.

### Day 23 (Wed): open
- Merging the monitoring policy into Day 18 freed this day. It needs a purpose (see below).

### Day 24 (Thu): Christmas Eve (proposed)
- Santa reads the summary, then asks questions. Each answer goes one layer down, all the way to the law.
- Santa asks about the red count. It is zero, or each toy still red is answered for.
- Sandy answers for the finding himself.
- The go decision and the sleigh leaving. At midnight the monitoring policy takes over.
- Santa keeps Day 1's promise. That scene is Eddie's to write.
- Exercises: matching Santa's questions to layers, a final seven-layer table, whether a clean audit means no vulnerabilities, and a `choice` branch for the ending.

---

Still open:

- The meanings of the four audit result types (drafts in `README.md`).
- What Day 23 is for. One option that adds no new incident: the last red toys from the sweep are cleared or held back, so the count Santa asks about on Day 24 is settled on the page. Day 21's scare now points straight at this.
- What last week's logs answer to once the policy has a `version` (Day 18): name the Day 10 text 1.0.0 after the fact, or point at its date.
- `README.md` still has the old order (monitoring policy on Day 21, audit on Days 19, 20, 22 and 23) and has none of the changes above.
