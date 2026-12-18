/**
 * Renders the resume as a full HTML document from the shared content files.
 * Pure function: no file or DOM access. The document links ./resume.css (not inlined);
 * scripts/build-resume.mjs copies the stylesheet next to the generated HTML.
 */

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const shortUrl = (url) => String(url).replace(/^https?:\/\//, '').replace(/\/$/, '')

const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`

const section = (title, body) => `<section><h2>${esc(title)}</h2>${body}</section>`

export function renderResume({ profile, projects, toolkit, languages }) {
  const header = `<header>
  <h1>${esc(profile.name)}</h1>
  <p class="title">${esc(profile.resumeTitle)}</p>
  <p class="contact">${esc(profile.location)} | ${esc(profile.phone)} | ${link(`mailto:${profile.email}`, profile.email)}</p>
  <p class="contact">${link(profile.links.linkedin, 'LinkedIn')} | ${link(profile.links.github, 'GitHub')} | ${link(profile.links.leetcode, 'LeetCode')}</p>
</header>`

  const summary = section('Summary', `<p>${esc(profile.pitch)} ${esc(profile.summary)}</p>`)

  const { degree, institution, year, location } = profile.education
  const education = section(
    'Education',
    `<p><strong>${esc(institution)}, ${esc(location)}</strong> | ${esc(degree)} | Expected graduation: ${esc(year)}</p>`,
  )

  const skillRows = [
    { group: 'Languages', items: languages },
    ...toolkit.map((t) => ({ group: t.group, items: t.items })),
  ]
  const skills = section(
    'Technical Skills',
    skillRows
      .map((r) => `<p class="skill"><strong>${esc(r.group)}:</strong> ${esc(r.items.join(', '))}</p>`)
      .join('\n'),
  )

  const experience = section(
    'Experience',
    profile.experience
      .map(
        (e) => `<div class="entry">
<p><strong>${esc(e.role)}</strong> | ${esc(e.org)} | ${esc(e.duration)}</p>
<ul>${(e.bullets?.length ? e.bullets : [e.summary]).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
</div>`,
      )
      .join('\n'),
  )

  const projectBlocks = projects
    .map(
      (p) => `<div class="entry project">
<p><strong>${esc(p.title)}</strong> | ${esc(p.stack.join(', '))} | ${esc(p.year)}</p>
<p class="role"><em>${esc(p.role)}</em> | ${link(p.repoUrl, shortUrl(p.repoUrl))}${p.demoUrl ? ` | ${link(p.demoUrl, `Live: ${shortUrl(p.demoUrl)}`)}` : ""}</p>
<ul>${p.resumeBullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
</div>`,
    )
    .join('\n')
  const projectsSection = section('Projects', projectBlocks)

  const additional = section(
    'Additional',
    `<p>LeetCode: ${link(profile.links.leetcode, shortUrl(profile.links.leetcode))}</p>`,
  )

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(profile.name)} - Resume</title>
<link rel="stylesheet" href="./resume.css">
</head>
<body>
${[header, summary, education, skills, experience, projectsSection, additional].join('\n')}
</body>
</html>
`
}
