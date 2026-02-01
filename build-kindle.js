const { marked } = require("marked");
const fs = require("fs");
const path = require("path");

// ─── File ordering (exact reading order) ────────────────────────────
const FILE_ORDER = [
  "book/part-i/part-i-intro.md",
  "book/part-i/chapter-01-what-is-a-computer.md",
  "book/part-i/chapter-02-operating-systems.md",
  "book/part-i/chapter-03-the-internet.md",
  "book/part-ii/part-ii-intro.md",
  "book/part-ii/chapter-04-dev-environment.md",
  "book/part-ii/chapter-05-the-terminal.md",
  "book/part-ii/chapter-06-ai-coding-partner.md",
  "book/part-iii/part-iii-intro.md",
  "book/part-iii/chapter-07-first-lines-of-code.md",
  "book/part-iii/chapter-08-control-flow.md",
  "book/part-iii/chapter-09-functions.md",
  "book/part-iii/chapter-10-data-structures.md",
  "book/part-iii/chapter-11-errors-and-debugging.md",
  "book/projects/milestone-01-personal-dashboard.md",
  "book/part-iv/part-iv-intro.md",
  "book/part-iv/chapter-12-html-css.md",
  "book/part-iv/chapter-13-javascript-browser.md",
  "book/part-iv/chapter-14-react.md",
  "book/part-iv/chapter-15-ux-design.md",
  "book/part-iv/chapter-16-backend.md",
  "book/part-iv/chapter-17-databases.md",
  "book/part-iv/chapter-18-auth-security.md",
  "book/projects/milestone-02-linkboard.md",
  "book/part-v/part-v-intro.md",
  "book/part-v/chapter-19-git.md",
  "book/part-v/chapter-20-deployment.md",
  "book/part-v/chapter-21-testing.md",
  "book/part-v/chapter-22-code-quality.md",
  "book/part-vi/part-vi-intro.md",
  "book/part-vi/chapter-23-how-ai-works.md",
  "book/part-vi/chapter-24-ai-apis.md",
  "book/part-vi/chapter-25-prompt-engineering.md",
  "book/part-vi/chapter-26-rag-embeddings.md",
  "book/part-vi/chapter-27-ai-agents.md",
  "book/projects/milestone-03-studybot.md",
  "book/part-vii/part-vii-intro.md",
  "book/part-vii/chapter-28-landscape.md",
  "book/part-vii/chapter-29-career.md",
  "book/appendices/appendix-a-environment-setup.md",
  "book/appendices/appendix-b-javascript-reference.md",
  "book/appendices/appendix-c-terminal-reference.md",
  "book/appendices/appendix-d-git-reference.md",
  "book/appendices/appendix-e-ai-prompt-reference.md",
];

// ─── Helpers ────────────────────────────────────────────────────────

function generateSlug(heading) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function classifyEntry(heading, filePath) {
  if (/^Part\s/i.test(heading)) return "part";
  if (/^Milestone/i.test(heading)) return "milestone";
  if (/^Appendix/i.test(heading)) return "appendix";
  if (/^Chapter/i.test(heading)) return "chapter";
  // Fallback based on path
  if (filePath.includes("part-") && filePath.includes("intro")) return "part";
  if (filePath.includes("milestone")) return "milestone";
  if (filePath.includes("appendix") || filePath.includes("appendices")) return "appendix";
  return "chapter";
}

// ─── Marked configuration ───────────────────────────────────────────

marked.setOptions({
  gfm: true,
  breaks: false,
});

// ─── Process each file ──────────────────────────────────────────────

function processFile(filePath) {
  const fullPath = path.join(__dirname, filePath);
  const content = fs.readFileSync(fullPath, "utf-8");
  const lines = content.split("\n");

  // Extract first H1 heading
  const h1Line = lines.find((l) => l.startsWith("# "));
  const heading = h1Line ? h1Line.replace(/^#\s+/, "") : path.basename(filePath, ".md");
  const slug = generateSlug(heading);
  const type = classifyEntry(heading, filePath);

  // Convert markdown to HTML
  const html = marked.parse(content);

  return { slug, heading, type, html, filePath };
}

// ─── Build TOC ──────────────────────────────────────────────────────

function buildTOC(entries) {
  let html = '<nav id="toc">\n';
  html += '<h1 style="text-align: center; border-bottom: 2px solid #333; padding-bottom: 0.4em;">Table of Contents</h1>\n';

  for (const entry of entries) {
    let style = "";
    let cls = "";

    switch (entry.type) {
      case "part":
        style = 'style="margin: 1.2em 0 0.2em 0; font-weight: bold; font-size: 1.1em;"';
        break;
      case "chapter":
        style = 'style="margin: 0.2em 0 0.2em 1.5em;"';
        break;
      case "milestone":
        style = 'style="margin: 0.6em 0 0.2em 1.5em; font-style: italic;"';
        break;
      case "appendix":
        style = 'style="margin: 0.2em 0 0.2em 1.5em;"';
        break;
    }

    html += `  <p ${style}><a href="#${entry.slug}">${entry.heading}</a></p>\n`;
  }

  html += "</nav>\n";
  return html;
}

// ─── Inline CSS ─────────────────────────────────────────────────────

const CSS = `
  /* ── Base ────────────────────────────────── */
  body {
    font-family: Georgia, "Times New Roman", serif;
    line-height: 1.7;
    margin: 1em;
    color: #1a1a1a;
    max-width: 100%;
  }

  /* ── Headings ───────────────────────────── */
  h1 {
    font-size: 1.8em;
    margin-top: 0.5em;
    margin-bottom: 0.4em;
    border-bottom: 1px solid #555;
    padding-bottom: 0.2em;
    line-height: 1.3;
  }

  h2 {
    font-size: 1.4em;
    margin-top: 1.8em;
    margin-bottom: 0.3em;
    line-height: 1.3;
  }

  h3 {
    font-size: 1.15em;
    margin-top: 1.4em;
    margin-bottom: 0.2em;
    line-height: 1.3;
  }

  /* ── Paragraphs ─────────────────────────── */
  p {
    margin: 0.8em 0;
  }

  /* ── Code blocks ────────────────────────── */
  pre {
    background-color: #f4f4f4;
    border: 1px solid #ddd;
    border-left: 3px solid #888;
    padding: 0.8em 1em;
    overflow-x: auto;
    white-space: pre;
    font-size: 0.78em;
    line-height: 1.45;
    margin: 1.2em 0;
  }

  pre code {
    font-family: "Courier New", Courier, monospace;
    background: none;
    border: none;
    padding: 0;
    font-size: inherit;
  }

  /* ── Inline code ────────────────────────── */
  code {
    font-family: "Courier New", Courier, monospace;
    background-color: #f0f0f0;
    padding: 0.1em 0.3em;
    border-radius: 2px;
    font-size: 0.88em;
  }

  /* ── Blockquotes ────────────────────────── */
  blockquote {
    border-left: 3px solid #666;
    margin: 1.2em 0;
    padding: 0.5em 1em;
    background-color: #fafafa;
    font-style: italic;
    color: #333;
  }

  blockquote p {
    margin: 0.3em 0;
  }

  blockquote strong {
    font-style: normal;
  }

  /* ── Lists ──────────────────────────────── */
  ul, ol {
    margin: 0.8em 0;
    padding-left: 2em;
  }

  li {
    margin: 0.3em 0;
  }

  li > ul, li > ol {
    margin: 0.2em 0;
  }

  /* ── Horizontal rules ───────────────────── */
  hr {
    border: none;
    border-top: 1px solid #ccc;
    margin: 2em 0;
  }

  /* ── Links ──────────────────────────────── */
  a {
    color: #0055aa;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  /* ── Tables ─────────────────────────────── */
  table {
    border-collapse: collapse;
    margin: 1em 0;
    width: 100%;
    font-size: 0.9em;
  }

  th, td {
    border: 1px solid #999;
    padding: 0.5em 0.7em;
    text-align: left;
  }

  th {
    background-color: #f0f0f0;
    font-weight: bold;
  }

  /* ── TOC ────────────────────────────────── */
  #toc {
    margin-bottom: 2em;
  }

  #toc a {
    color: #0055aa;
    text-decoration: none;
  }

  #toc a:hover {
    text-decoration: underline;
  }

  /* ── Chapter sections ───────────────────── */
  section.chapter {
    page-break-before: always;
    margin-top: 3em;
  }

  /* Back-to-top link after each section */
  .back-to-toc {
    text-align: right;
    margin-top: 2em;
    margin-bottom: 1em;
    font-size: 0.85em;
  }

  .back-to-toc a {
    color: #666;
    text-decoration: none;
    border: 1px solid #ccc;
    padding: 0.3em 0.8em;
    border-radius: 3px;
  }

  .back-to-toc a:hover {
    background-color: #f0f0f0;
    text-decoration: none;
  }

  /* ── Title page ─────────────────────────── */
  .title-page {
    text-align: center;
    padding: 4em 1em 3em 1em;
  }

  .title-page h1 {
    font-size: 2.5em;
    border: none;
    margin-bottom: 0.2em;
  }

  .title-page .subtitle {
    font-size: 1.2em;
    color: #555;
    margin-bottom: 2em;
  }

  .title-page .author {
    font-size: 1.1em;
    color: #333;
  }
`;

// ─── Build the HTML ─────────────────────────────────────────────────

function build() {
  console.log("Processing markdown files...");

  const entries = FILE_ORDER.map((f) => {
    const entry = processFile(f);
    console.log(`  [${entry.type.padEnd(9)}] ${entry.heading}`);
    return entry;
  });

  console.log(`\nProcessed ${entries.length} files.`);
  console.log("Building TOC...");

  const toc = buildTOC(entries);

  console.log("Assembling HTML...");

  const sectionsHtml = entries
    .map((entry) => {
      return [
        `<section class="chapter" id="${entry.slug}">`,
        entry.html,
        `<div class="back-to-toc"><a href="#toc">\u2191 Table of Contents</a></div>`,
        `</section>`,
      ].join("\n");
    })
    .join("\n\n");

  const titlePage = `
<div class="title-page">
  <h1>Making Stuff</h1>
  <p class="subtitle">A Complete Guide to Building Software<br>From Zero to AI-Powered Applications</p>
  <p class="author">Josh Perera</p>
</div>
<hr>
`;

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Making Stuff - A Complete Guide to Building Software</title>
  <style>${CSS}
  </style>
</head>
<body>

${titlePage}

${toc}

${sectionsHtml}

</body>
</html>`;

  const outPath = path.join(__dirname, "making-stuff.html");
  fs.writeFileSync(outPath, fullHtml, "utf-8");

  const sizeMB = (Buffer.byteLength(fullHtml, "utf-8") / 1024 / 1024).toFixed(2);
  console.log(`\nDone! Output: ${outPath}`);
  console.log(`File size: ${sizeMB} MB`);
  console.log(`Sections: ${entries.length}`);
}

build();
