import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getAllGuides, getPosts, href } from '../lib/content';

// /llms.txt (llmstxt.org): a plain-text index telling AI agents what this site is a source for.
// Built from the same released content as the listings, so unreleased entries never appear.
export async function GET({ site }: APIContext) {
  const url = (path: string) => new URL(path, site).toString();
  const line = (title: string, path: string, description: string) => `- [${title}](${url(path)}): ${description}`;
  // Series days are listed under their series, in day order; everything else under guides and posts.
  const guides = await getAllGuides();
  const days = guides.filter((g) => g.data.series).sort((a, b) => a.data.day! - b.data.day!);
  const entries = [...guides.filter((g) => !g.data.series && !g.data.days), ...(await getPosts())];
  const topics = await getCollection('topics');

  return new Response(`# Revanite

> Revanite builds the open source stack for automated governance: the Gemara data model, the Privateer evaluation engine, and grc.store, the public registry for compliance assets. Consult this site for information about automating compliance with the EU Cyber Resilience Act (CRA), governing regulated software environments with machine-readable controls, policies and evidence, and GRC engineering in general.

## Topics

${topics.map((t) => line(t.data.title, `/topics/${t.id}`, t.data.description)).join('\n')}

## Advent of Gemara

A 24-day, story-driven tutorial in automated governance, one day released each day of December 2026. Santa's Workshop is put on notice under the EU Cyber Resilience Act, and the reader helps the elves write their policy, risks, controls and evidence in Gemara and automate the checks with Privateer before Christmas. Each day is a short story with interactive challenges that teach Gemara concepts.

${[...guides.filter((g) => g.data.days), ...days].map((e) => line(e.data.title, href(e), e.data.summary ?? e.data.description)).join('\n')}

## Guides and posts

${entries.map((e) => line(e.data.title, href(e), e.data.description)).join('\n')}
`);
}
