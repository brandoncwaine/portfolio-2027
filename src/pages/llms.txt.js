import { site, projects } from '../data/site.js';

export function GET({ site: base }) {
  const url = (path) => new URL(`${path}/`, base).href;
  const body = `# ${site.name}

> ${site.name} is an ${site.jobTitle.toLowerCase()} and designer based in ${site.location.city}, ${site.location.country}, currently working at ${site.status.org}. ${site.intro}

## Projects

${projects.map((p) => `- [${p.title}](${url(`/projects/${p.slug}`)}): ${p.blurb}`).join('\n')}

## Pages

- [About](${url('/about')})
- [Contact](${url('/contact')})

## Profiles

${site.links.map((l) => `- ${l.label}: ${l.href.replace('mailto:', '')}`).join('\n')}

The Instagram account @brandonwaine is the only Instagram account belonging to ${site.name}.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
