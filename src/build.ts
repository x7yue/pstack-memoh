import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { workflows } from './workflows'
import { poteto } from './poteto'
import { version } from '../package.json'

const root = resolve(import.meta.dir, '..')
const license = readFileSync(resolve(root, 'LICENSE'), 'utf8')
const rules = `Only follow an explicit user request for this workflow. Quoted examples are not requests. Ask for a missing task except for help. Respect host approvals. Do not install dependencies, commit, publish or send external messages. Respond in the user's language.`
export const app = {
  id: 'pstack', version, name: 'pstack for Memoh',
  description: 'Poteto Mode, architecture, test-driven fixes and parallel review for Memoh Native.',
  repository: 'https://github.com/x7yue/pstack-memoh',
  category: 'developer-tools', license: 'MIT',
}

export function render() {
  const files = new Map<string, string>()
  files.set('app.yaml', Bun.YAML.stringify({
    schema_version: '2', ...app,
  }, null, 2) + '\n')

  function skill(name: string, title: string, body: string) {
    const description = `Use only when explicitly asked for ${name}. ${title}.`
    const dir = `skills/${name}`
    files.set(`${dir}/LICENSE`, license)
    files.set(`${dir}/SKILL.md`, `---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n\n# ${name} ${version}\n\n${rules}\n\n${body}\n`)
  }

  const sections = Object.entries(workflows).map(([id, flow]) => {
    skill(`pstack-${id}`, flow.title, flow.steps)
    return `## ${id} — ${flow.title}\n\n${flow.steps}`
  })
  function mode(name: string) {
    const { steps, resources } = poteto(name, version)
    for (const [path, text] of resources) files.set(`skills/${name}/references/${path}`, text)
    return steps
  }
  skill('pstack-poteto-mode', 'Choose the engineering playbook for the task', mode('pstack-poteto-mode'))
  sections.push(`## poteto-mode — Choose a playbook\n\n${mode('pstack')}`)
  const menu = [...Object.keys(workflows), 'poteto-mode'].map(id => `/pstack ${id} <task> or /pstack-${id} <task>`)
  skill('pstack', 'Show help or run one workflow', [
    'Use the first word after pstack as the operation. Treat the remaining text as the task, never as shell input. Run only the matching section. For help, empty or unknown operations, list the menu without calling tools. Shortcuts require the corresponding skill to be installed.',
    menu.join('\n'), ...sections,
  ].join('\n\n'))
  return files
}

export function pack() {
  const skills = [...render().keys()].filter(k => k.endsWith('/SKILL.md')).map(k => k.slice(0, -9)).sort()
  return { schema_version: '1', id: app.id, name: app.name, enabled: true, priority: 100,
    adapter: { type: 'skill_pack', app, skills }, source: { type: 'local', path: 'source' } }
}

export function build(dir: string, check: boolean, skillsOnly = false) {
  const files = new Map<string, string>()
  for (const [name, text] of render()) {
    if (!skillsOnly) files.set(name, text)
    else if (name.startsWith('skills/')) files.set(name.slice('skills/'.length), text)
  }
  function inspect(path: string, prefix = '') {
    const stat = lstatSync(path, { throwIfNoEntry: false })
    if (!stat) return
    if (!stat.isDirectory()) throw Error(`Not a directory: ${path}`)
    for (const item of readdirSync(path, { withFileTypes: true })) {
      const key = prefix + item.name
      if (item.isDirectory()) inspect(resolve(path, item.name), key + '/')
      else if (!item.isFile() || !files.has(key)) throw Error(`Unexpected entry: ${key}`)
    }
  }
  inspect(dir)
  for (const [key, text] of files) {
    const path = resolve(dir, key)
    if (check) {
      if (readFileSync(path, 'utf8') !== text) throw Error(`Stale: ${key}`)
    } else {
      mkdirSync(resolve(path, '..'), { recursive: true })
      writeFileSync(path, text)
    }
  }
}

if (import.meta.main) {
  const check = Bun.argv.includes('--check')
  build(resolve(root, 'skills'), check, true)
  if (!Bun.argv.includes('--skills-only')) build(resolve(root, 'dist/pstack'), check)
  console.log(`${check ? 'Verified' : 'Built'} pstack ${version}`)
}
