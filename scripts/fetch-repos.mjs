import { readFile, writeFile, mkdir } from 'node:fs/promises';

const repos = JSON.parse(await readFile('src/data/repos.json', 'utf8'));
const headers = { 'User-Agent': 'portfolio-build' };
const MAX_LANGS = 3;
const IGNORE = new Set([]);

if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

await mkdir('public/assets/projects', { recursive: true });

const projects = [];
for (const { url } of repos) {
  const [owner, repo] = url.split('/');

  const res = await fetch(`https://api.github.com/repos/${url}`, { headers });
  if (!res.ok) {
    console.warn(`Pulando ${url}: HTTP ${res.status}`);
    continue;
  }
  const data = await res.json();

  const langRes = await fetch(`https://api.github.com/repos/${url}/languages`, { headers });
  const languages = langRes.ok
    ? Object.keys(await langRes.json())
        .filter((l) => !IGNORE.has(l))
        .slice(0, MAX_LANGS)
    : [];

  let image = null;
  const img = await fetch(`https://raw.githubusercontent.com/${url}/HEAD/Repo-Image.png`);
  if (img.ok) {
    await writeFile(`public/assets/projects/${repo}.png`, Buffer.from(await img.arrayBuffer()));
    image = `assets/projects/${repo}.png`;
  } else {
    console.warn(`${url}: sem Repo-Image.png`);
  }

  projects.push({
    name: data.name,
    description: data.description ?? '',
    url: data.html_url,
    image,
    languages,
  });
}

await writeFile('src/data/projects.json', JSON.stringify(projects, null, 2));
console.log(`${projects.length} projetos gerados.`);
