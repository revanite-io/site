---
title: "ORBIT Working Group: 2026 in review"
description: "Eddie Knight's own look back at 2026 in the ORBIT Working Group, the year its projects started working as a set to describe, check and show a project's security practices."
date: 2027-01-01
authors: [eddie]
tags: [osps-baseline, gemara, privateer, cra]
---

I chair the ORBIT Working Group. This is my own look back at the group’s year, not an official ORBIT or OpenSSF post.

In 2026, the ORBIT projects started working as a set. A project can now describe its security practices, check them against a shared baseline and show the results, using tools that are built to fit together.

[ORBIT](https://github.com/ossf/wg-orbit) is the OpenSSF working group for Open Resources for Baselines, Interoperability, and Tooling. It’s home to the standards and tools that help open source projects show how secure they are, and help the people who depend on them understand the answer.

## The Baseline is catching on

The [Open Source Project Security (OSPS) Baseline](https://baseline.openssf.org) sets out the minimum security practices for an open source project. It had two releases in 2026, in [February](https://baseline.openssf.org/versions/2026-02-19) and [August](https://baseline.openssf.org/versions/2026-08-28).

The [OpenSSF Best Practices Badge](https://www.bestpractices.dev) added support for all three Baseline levels, so projects can now earn a badge for meeting them. By mid-December, 676 projects had met level one, up from 352 at the end of September.

Two [Security Slams](https://securityslam.com), run by CNCF’s TAG Security & Compliance, helped projects get there. In the spring, 14 projects took part and earned 28 Slam badges. In the fall, 30 projects took part and earned 98. ORBIT’s own projects joined in too, with Minder and Privateer taking part both times.

[CloudNativePG](https://openssf.org/blog/2026/12/10/case-study-cloudnativepg-strengthens-security-with-osps-baseline-and-gemara/) shows what that can lead to. It took part in the spring and now reports meeting every level two requirement. Alongside dozens of other Slam participants, it also published a Security Insights file and a threat assessment in Gemara format.

ORBIT also worked with the TAG on [security assessment guidance](https://security-assessments.openssf.org) that any open source project can use. Read more in [my look back at the TAG’s 2026](/blog/tag-security-compliance-2026).

## The ORBIT Projects

* **Gemara** reached version 1.0, and the Baseline upgraded to it in April. Read [our year in review for Gemara](https://gemara.openssf.org/2026-debrief).
* **Privateer** joined the OpenSSF Sandbox as part of ORBIT. It powers the Baseline scanner for GitHub repositories, which now has a check for every requirement, though some are best when supplemented by the new Privateer LLM integration, or a human to confirm the result. Read [our year in review for Privateer](https://privateerproj.com/2026-debrief/).
* [Security Insights](https://security-insights.openssf.org), a standard file for sharing a project’s security information, got an updated website with [a step-by-step editor](https://security-insights.openssf.org/editor/). It was also recommended in an [official playbook from ENISA](https://www.enisa.europa.eu/publications/enisa-secure-by-design-and-default-playbook), the EU’s cybersecurity agency. The latest `2.3.0` release brings additional support for use cases related to the Cyber Resilience Act (CRA).
* [Minder](https://mindersec.dev), which checks repositories against security policies and helps fix problems, became an official ORBIT initiative. It added a myriad of new features, early Baseline support for GitLab, and gained two maintainers through its mentorship program. 

## Getting ready for the Cyber Resilience Act

The EU’s Cyber Resilience Act raises the bar for manufacturers who use open source. In 2026, ORBIT started the Launchpad group to help them prepare. It has compared the Act with the Baseline and is drafting guidance on how to evaluate open source components before relying on them.

This work supports compliance, but it doesn’t replace the regulation or legal advice.

## New people, new ideas

New contributors arrived across the projects all year, many of them through mentorship programs. That energy is welcome, and it also means reviewers are in demand. If you have experience to share, reviewing a pull request is one of the most useful things you can do.

We also started a Definitions group to give new catalogs a home. A proposed baseline for AI is one of the first ideas under discussion.

## What’s next

* **Security Insights 2.3** is out now, with new fields for data related to the Cyber Resilience Act.
* **The first version of the due diligence guidance** is expected from Launchpad early in 2027.
* **Gemara’s maintainers** are proposing to stabilize more of its schemas.
* **The Winter Security Slam** runs February 15 to March 12 and is open to any open source project. [Registration is open now](https://securityslam.com/slam26/register).

Thank you to everyone who wrote, reviewed, tested, mentored and showed up in 2026. ORBIT meets every two weeks and is open to anyone, whether or not you’re an OpenSSF member. Say hello in [#wg-orbit on the OpenSSF Slack](https://openssf.slack.com/archives/C08NJTFAL74).
