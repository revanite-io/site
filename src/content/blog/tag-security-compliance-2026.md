---
title: "CNCF TAG Security & Compliance: 2026 in review"
description: "Eddie Knight's personal look back at the 2026 work of CNCF's TAG Security & Compliance: updated guidance, short how-to guides, hands-on reviews and two Security Slams."
date: 2027-01-01
authors: [eddie]
tags: [osps-baseline, gemara]
---

I’m Chair Emeritus of CNCF’s TAG Security & Compliance, and I help run its Security Slams. This is my own look back at the group’s year, not an official TAG or CNCF post.

In 2026, TAG Security & Compliance focused on security help that projects can use right away: updated guidance, short how-to guides, hands-on reviews and two Security Slams.

[TAG Security & Compliance](https://contribute.cncf.io/community/tags/security-and-compliance/) is the CNCF technical advisory group that helps cloud native projects, and the people who use them, stay secure. We write guidance, review projects and advise CNCF’s Technical Oversight Committee.

## Two Security Slams

The [Security Slam](https://securityslam.com) is a month-long push to help open source projects improve their security. In 2026 we ran two, in partnership with OpenSSF, and opened them to any open source project.

In the spring, 14 projects took part and earned 28 badges. In the fall, 30 projects took part and earned 98. [CloudNativePG](https://openssf.org/blog/2026/12/10/case-study-cloudnativepg-strengthens-security-with-osps-baseline-and-gemara/) shows what can come of it: the project used the spring event to organize its security work, and now reports meeting every level two requirement in the [Open Source Project Security (OSPS) Baseline](https://baseline.openssf.org).

## Guidance you can use

* [Cloud Native Security Controls Catalog](https://contribute.cncf.io/blog/2026/06/10/cloud-native-security-controls-catalog). We refreshed the 2022 catalog and published it in [Gemara](/topics/gemara) format, so software can read it as well as people. It works with the same tools as the OSPS Baseline and FINOS Common Cloud Controls.
* [Identity and Access Management Whitepaper](https://www.cncf.io/blog/2026/06/04/identity-and-access-management-whitepaper/). Published in June, it gives practical advice on controlling who and what can access cloud native systems.
* **Recipe cards.** These short guides walk maintainers through one task at a time. The first two cover [securing GitHub Actions dependencies](https://www.cncf.io/blog/2026/05/04/securing-github-actions-ci-dependencies-recipe-card/) and [handling vulnerability reports](https://www.cncf.io/blog/2026/09/07/handling-vulnerability-reports-recipe-card/).

## Reviewing projects

A self-assessment is a project’s own account of how it works, what could go wrong and how it stays secure. CNCF’s repository gained eight of them in 2026, including Kubeflow, KubeVirt, kcp and ORAS.

We also completed a [joint assessment with Kyverno](https://github.com/cncf/toc/blob/main/projects/kyverno/security-assessment/joint-assessment.md), where TAG members and project maintainers worked through the project’s security together. Any CNCF project is invited to reach out to the TAG for support with a joint assessment.

Our approach to assessments is reaching beyond CNCF, too. In 2025 the TAG donated its assessment guidance to OpenSSF, and in 2026 it was published as [its own site](https://security-assessments.openssf.org). It has step-by-step guides and templates for self-assessments and joint assessments that any open source project can use.

## New people in the lead

Four new tech leads joined us in July 2026. Thank you to them for stepping up, and to the outgoing leads for years of steady work. We hold separate meetings for the Americas and Asia-Pacific, so there’s a time that works for more people.

## Working with our neighbors

Much of this work connects to projects at OpenSSF. The controls catalog uses Gemara, and the Security Slams are built around the OSPS Baseline. You can read more in [our year in review for Gemara](https://gemara.openssf.org/2026-debrief). We worked with OpenSSF’s ORBIT Working Group on the Security Slams and the assessment guidance. Read more in [my look back at ORBIT’s 2026](/blog/orbit-2026-in-review).

## What’s next

* **The Winter Security Slam** runs February 15 to March 12 and is open to any open source project. [Registration is open now](https://securityslam.com/slam26/register).
* **Two whitepapers are in progress**, on AI security and on authentication and authorization for MCP, the protocol that connects AI models to tools and data.
* **CNCF’s security guidelines for projects** are being refreshed.
* **More project assessments** are on the way, and we’d welcome help reviewing them.

Thank you to everyone who wrote, reviewed, advised and took part in 2026. Our meetings are open to anyone. Find us in #tag-security-and-compliance on the CNCF Slack.
