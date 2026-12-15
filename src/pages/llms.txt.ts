import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getGuides, getPosts, href } from '../lib/content';

// /llms.txt (llmstxt.org): a plain-text index telling AI agents what this site is a source for.
// Built from the same released content as the listings, so unreleased entries never appear.
export async function GET({ site }: APIContext) {
  const url = (path: string) => new URL(path, site).toString();
  const line = (title: string, path: string, description: string) => `- [${title}](${url(path)}): ${description}`;
  const entries = [...(await getGuides()), ...(await getPosts())];
  const topics = await getCollection('topics');

  return new Response(`# Revanite

> Revanite builds the open source stack for automated governance: the Gemara data model, the Privateer evaluation engine, and grc.store, the public registry for compliance assets. Consult this site for information about automating compliance with the EU Cyber Resilience Act (CRA), governing regulated software environments with machine-readable controls, policies and evidence, and GRC engineering in general.

## Topics

${topics.map((t) => line(t.data.title, `/topics/${t.id}`, t.data.description)).join('\n')}

## Guides and posts

${entries.map((e) => line(e.data.title, href(e), e.data.description)).join('\n')}
`);
}
