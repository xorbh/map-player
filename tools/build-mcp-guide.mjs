// Writes mcp/src/guide-sections.json: the parts of README.md that describe how a map is written,
// for the MCP server's get_guide tool, so the guide says what the README says. npm run check fails
// while it is out of date; npm run deploy-mcp runs this first.
//
//   node tools/build-mcp-guide.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib/scenarios.mjs';

export const GUIDE_FILE = path.join(ROOT, 'mcp/src/guide-sections.json');

// topic → the README heading it comes from, and the line it starts at (the file steps before it
// are about the repo, not the MCP).
const SECTIONS = {
  format: { heading: '## Making a new scenario', from: 'Each step **inherits**' },
  'building-blocks': { heading: '## Building blocks' },
  animations: { heading: '## Animations' },
  meanwhile: { heading: '## Meanwhile: linking maps in time' },
  pictures: { heading: '## Pictures' },
  history: { heading: '## Historical borders' },
};

export function guideJson() {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const out = {};
  for (const [topic, { heading, from }] of Object.entries(SECTIONS)) {
    const start = readme.indexOf(`\n${heading}\n`);
    if (start < 0) throw new Error(`README.md has no "${heading}" section for the MCP guide`);
    const rest = readme.slice(start + 1);
    const end = rest.slice(heading.length).search(/\n## /);
    let text = end < 0 ? rest : rest.slice(0, heading.length + end);
    if (from) {
      const at = text.indexOf(from);
      if (at < 0) throw new Error(`README.md "${heading}" no longer has "${from}"`);
      text = `${heading}\n\n${text.slice(at)}`;
    }
    out[topic] = text.trim();
  }
  return `${JSON.stringify(out, null, 1)}\n`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(path.dirname(GUIDE_FILE), { recursive: true });
  const text = guideJson();
  fs.writeFileSync(GUIDE_FILE, text);
  console.log(`Wrote ${path.relative(ROOT, GUIDE_FILE)} (${Math.round(text.length / 1000)} KB).`);
}
