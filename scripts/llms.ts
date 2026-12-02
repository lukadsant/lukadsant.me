import fg from 'fast-glob'
import fs from 'fs-extra'
import matter from 'gray-matter'
import { education, experiences, metrics, productionStack, projectStack } from '../src/data/portfolio'

const DOMAIN = 'https://lukadsant.dev'

interface CaseStudy {
  name: string
  scope?: string
  category: string
  headlineResult?: string
  demo?: string
  repo?: string
  stack: string[]
  problem: string
  solution: string[]
  tradeoffs: { question: string, reasons: string[] }[]
  results: string[]
  learnings: string
}

interface ProjectEntry {
  name: string
  link?: string
  year?: string
  result?: string
  desc: string
  type?: string
}

async function run() {
  const indexRaw = await fs.readFile('./pages/index.md', 'utf-8')
  const indexData = matter(indexRaw).data as {
    title?: string
    description?: string
    cases?: CaseStudy[]
  }

  const projectsRaw = await fs.readFile('./pages/projects.md', 'utf-8')
  const projectsData = matter(projectsRaw).data as {
    projects?: Record<string, ProjectEntry[]>
  }

  const postFiles = await fg('pages/posts/*.md')
  const posts = (
    await Promise.all(
      postFiles
        .filter(f => !f.endsWith('/index.md'))
        .map(async (file) => {
          const raw = await fs.readFile(file, 'utf-8')
          const { data } = matter(raw)
          if (!data.title)
            return null
          const slug = file.replace(/^pages/, '').replace(/\.md$/, '')
          return {
            title: String(data.title),
            date: data.date ? new Date(data.date).toISOString().slice(0, 10) : '',
            duration: data.duration ? String(data.duration) : '',
            url: `${DOMAIN}${slug}`,
          }
        }),
    )
  )
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .sort((a, b) => a.url.localeCompare(b.url))

  const cases = indexData.cases ?? []
  const projectGroups = projectsData.projects ?? {}

  // 1. Short llms.txt (llmstxt.org convention)
  const llmsShort = [
    '# Luka D\'Sant',
    '',
    `> ${indexData.description || 'Desenvolvedor Full Stack Pleno em Recife. Construo SaaS multi-tenant, automações de processos críticos e IA aplicada em produção (Go, React, Python, PostgreSQL; Java/Spring em projetos).'}`,
    '',
    '- Localização: Recife/Olinda, PE, Brasil',
    '- Disponível para: Vagas Full-time (Desenvolvedor Full Stack Pleno), consultoria técnica e freelance sob demanda',
    '- Contato: contato@lukadsant.dev | https://linkedin.com/in/lukadsant | https://github.com/lukadsant',
    '',
    '## Páginas Principais',
    `- [Portfólio e Estudos de Caso](${DOMAIN}/): métricas em produção, 5 estudos de caso com tradeoffs, trajetória e stack`,
    `- [Catálogo Completo de Projetos](${DOMAIN}/projects): ${Object.values(projectGroups).flat().length} projetos organizados por categoria`,
    `- [Blog Técnico](${DOMAIN}/posts): ${posts.length} artigos da série "Resumo lúdico do Python for Everybody"`,
    `- [Currículo em PDF](${DOMAIN}/curriculo_luka_2026.pdf): versão atualizada para download`,
    `- [Conteúdo Completo para LLMs](${DOMAIN}/llms-full.txt): versão integral estruturada do portfólio`,
    '',
    '## Stack Principal (Uso em Produção)',
    ...productionStack.map(g => `- **${g.label}:** ${g.items.join(', ')}`),
    '',
    '## Projetos, Automações e Estudos',
    `- ${projectStack.join(' · ')}`,
    '',
    '## Estudos de Caso em Destaque',
    ...cases.map(c => `- **${c.name}**${c.scope ? ` (${c.scope})` : ''}: ${c.stack.join(', ')}`),
    '',
  ].join('\n')

  // 2. Full llms-full.txt (complete clean site content)
  const fullLines: string[] = [
    '# Luka D\'Sant — Desenvolvedor Full Stack Pleno',
    '',
    `> ${indexData.description || ''}`,
    '',
    `- Site: ${DOMAIN}`,
    '- GitHub: https://github.com/lukadsant',
    '- LinkedIn: https://linkedin.com/in/lukadsant',
    '- Email: contato@lukadsant.dev',
    `- Currículo PDF: ${DOMAIN}/curriculo_luka_2026.pdf`,
    '',
    '---',
    '',
    '## Principais Métricas',
    '',
    ...metrics.map(m => `- **${m.value}** — ${m.label} (${m.detail})`),
    '',
    '---',
    '',
    '## Estudos de Caso',
    '',
  ]

  for (const c of cases) {
    const outcomeHeading = c.scope === 'Produção' ? 'Resultados' : 'Entregáveis'
    fullLines.push(`### ${c.name}`)
    if (c.scope)
      fullLines.push(`- **Escopo:** ${c.scope}`)
    fullLines.push(`- **Categoria:** ${c.category}`)
    fullLines.push(`- **Stack:** ${c.stack.join(', ')}`)
    if (c.demo)
      fullLines.push(`- **Demo:** ${c.demo}`)
    if (c.repo)
      fullLines.push(`- **Repositório:** ${c.repo}`)
    if (c.headlineResult)
      fullLines.push(`- **Destaque:** ${c.headlineResult}`)
    fullLines.push('')
    fullLines.push(`**O Problema:** ${c.problem}`)
    fullLines.push('')
    fullLines.push('**A Solução:**')
    for (const s of c.solution)
      fullLines.push(`- ${s}`)
    fullLines.push('')
    fullLines.push('**Decisões Técnicas (Tradeoffs):**')
    for (const t of c.tradeoffs) {
      fullLines.push(`- *${t.question}*`)
      for (const r of t.reasons)
        fullLines.push(`  - ${r}`)
    }
    fullLines.push('')
    fullLines.push(`**${outcomeHeading}:**`)
    for (const r of c.results)
      fullLines.push(`- ${r}`)
    fullLines.push('')
    fullLines.push(`**Aprendizados:** ${c.learnings}`)
    fullLines.push('')
  }

  fullLines.push('---', '', '## Experiência Profissional', '')
  for (const exp of experiences) {
    fullLines.push(`### ${exp.role} — ${exp.company} (${exp.period})`)
    for (const h of exp.highlights)
      fullLines.push(`- ${h}`)
    fullLines.push('')
  }

  fullLines.push('---', '', '## Formação e Certificações', '')
  for (const edu of education)
    fullLines.push(`- **${edu.title}** — ${edu.org} (${edu.meta})`)

  fullLines.push('', '---', '', '## Competências Técnicas', '', '### Uso em Produção (Dia a dia)')
  for (const g of productionStack)
    fullLines.push(`- **${g.label}:** ${g.items.join(', ')}`)

  fullLines.push('', '### Projetos, Automações e Estudos')
  for (const item of projectStack)
    fullLines.push(`- ${item}`)

  fullLines.push('', '---', '', '## Catálogo Completo de Projetos (/projects)', '')
  for (const [category, items] of Object.entries(projectGroups)) {
    fullLines.push(`### ${category}`)
    for (const item of items) {
      const meta = [item.year, item.result, item.type].filter(Boolean).join(' · ')
      const linkSuffix = item.link && item.link !== '#' ? ` — ${item.link}` : ''
      fullLines.push(`- **${item.name}**${meta ? ` (${meta})` : ''}: ${item.desc}${linkSuffix}`)
    }
    fullLines.push('')
  }

  fullLines.push('---', '', '## Blog Técnico (/posts)', '')
  for (const p of posts) {
    const meta = [p.date, p.duration].filter(Boolean).join(' · ')
    fullLines.push(`- [${p.title}](${p.url})${meta ? ` (${meta})` : ''}`)
  }
  fullLines.push('')

  await fs.ensureDir('./dist')
  await fs.writeFile('./dist/llms.txt', llmsShort, 'utf-8')
  await fs.writeFile('./dist/llms-full.txt', fullLines.join('\n'), 'utf-8')
  console.log('Generated dist/llms.txt and dist/llms-full.txt')
}

run()
