import { defineEventHandler, setHeader } from 'h3'
import themeConfig from '~~/config/themeConfig.json'

/**
 * Dynamically generates `/llms.txt` from `config/themeConfig.json`
 * (and prerenders cleanly during `bun run generate` static export).
 */
export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  const siteUrl = (themeConfig.seo.url || 'https://example.com').replace(/\/+$/, '')
  const lines: string[] = [
    `# ${themeConfig.seo.siteName || themeConfig.identity.name}`,
    '',
    `> ${themeConfig.seo.description}`,
    '',
    '## Overview',
    `- **Name:** ${themeConfig.seo.author || themeConfig.identity.name}`,
    `- **Role:** ${themeConfig.identity.role}`,
    `- **Website:** ${siteUrl}/`
  ]

  if (Array.isArray(themeConfig.identity.languages) && themeConfig.identity.languages.length > 0) {
    lines.push(`- **Languages:** ${themeConfig.identity.languages.join(', ')}`)
  }

  if (Array.isArray(themeConfig.skills) && themeConfig.skills.length > 0) {
    lines.push(`- **Skills:** ${themeConfig.skills.map((s) => s.name).join(', ')}`)
  }

  if (Array.isArray(themeConfig.projects) && themeConfig.projects.length > 0) {
    lines.push('', '## Selected Projects')
    for (const project of themeConfig.projects) {
      const desc = project.subtitle ? ` — ${project.subtitle}` : ''
      lines.push(`- **${project.title}:** ${project.url}${desc}`)
    }
  }

  lines.push(
    '',
    '## Pages',
    `- **About:** ${siteUrl}/about`,
    `- **Career:** ${siteUrl}/career`,
    `- **Projects:** ${siteUrl}/projects`,
    `- **Contact:** ${siteUrl}/contact`
  )

  const contactEntries: Array<[string, string]> = [
    ['Email', themeConfig.contacts.email ? `mailto:${themeConfig.contacts.email}` : ''],
    ['WhatsApp', themeConfig.contacts.whatsapp || ''],
    ['Hire / Contact', themeConfig.cta.url || ''],
    ['GitHub', themeConfig.contacts.github || ''],
    ['LinkedIn', themeConfig.contacts.linkedin || ''],
    ['X (Twitter)', themeConfig.contacts.twitter || ''],
    ['Upwork', themeConfig.contacts.upwork || '']
  ].filter(([, val]) => Boolean(val)) as Array<[string, string]>

  if (contactEntries.length > 0) {
    lines.push('', '## Connect')
    for (const [label, url] of contactEntries) {
      lines.push(`- **${label}:** ${url}`)
    }
  }

  return `${lines.join('\n')}\n`
})
