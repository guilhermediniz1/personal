import { site, i18n, absUrl } from '../../app/utils/site'

// resumo em texto simples para ias (https://llmstxt.org)
export default defineEventHandler(async (event) => {
  const en = i18n.en, pt = i18n.pt
  const posts = await queryCollection(event, 'posts_en').where('draft', '=', false).order('date', 'DESC').select('path', 'title', 'description').all()
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `# ${site.name}

> ${site.name} is a ${en.role} (${pt.role}) from ${site.locality}, ${site.region}, Brazil, working with web, java, vue, ai and agents. works at ${site.employer.name} (${site.employer.url}) and is studying machine learning as a side project.

## services

${en.services.map(s => `- ${s.name}: ${s.description}`).join('\n')}

## pages

- [home](${site.url}/): who i am, services and latest posts
- [blog](${absUrl('/blog')}): technical posts
- [português](${absUrl('/pt')}): portuguese version of the site

## posts

${posts.map(p => `- [${p.title}](${absUrl(p.path)}): ${p.description}`).join('\n')}

## profiles

${site.sameAs.map(u => `- ${u}`).join('\n')}
`
})
