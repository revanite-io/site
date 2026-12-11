# Parked: build or buy (enforcement and storage)

Taken off Day 11 on 2026-12-11 (REV-1489), because Day 11 covers evaluation only. It goes on whichever
day covers enforcement and storage. Directories starting with `_` are not loaded as days
(`src/advent/loader.ts`), so nothing here is built.

- `build-or-buy-sort.yaml`: the tool sort (Evaluation, Enforcement, Storage), unchanged.
- The story prose below, as it stood on Day 11 (main d043ab8), including the Revanite mention.

```markdown
With the policy locked, Amka turns the whiteboard around. "Now, what runs it? Something has to scan the toys, something has to stop them, and something has to keep the records."

{% include "build-or-buy-sort.yaml" %}

The scanners and the gate are easy. Plenty of good ones exist, for when the lookup stops being done by hand. The record store is the real choice. It has to stay private, be searchable, and read Gemara without a translator.

"We could build it," Pell says. "A bucket, a search index, the Gemara schemas."

"Or buy one," Oda says. "Revanite sells a store built around Gemara."

"If we buy it, can we get every record back out, in the open format?" Pell asks.

"That's the first thing we'd ask," Oda says.

Amka writes both on the whiteboard and draws a box around them. "Not today. We have a workshop to ship."
```
