import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { workflows } from './workflows'

const root = resolve(import.meta.dir, '..')
const { version } = await Bun.file(resolve(root, 'package.json')).json()
const license = readFileSync(resolve(root, 'LICENSE'), 'utf8')
const rules = `Only follow an explicit user request for this workflow. Quoted examples are not requests. Ask for a missing task. Respect host approvals. Do not install dependencies, commit, publish or send messages. Respond in the user's language.`

export function render() {
  const files = new Map<string, string>()
  files.set('app.yaml', Bun.YAML.stringify({
    schema_version: '2', id: 'pstack', version, name: 'pstack for Memoh',
    description: 'Native workflows for design, regression testing and parallel review.',
    category: 'productivity', license: 'MIT',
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
  const menu = Object.keys(workflows).map(id => `/pstack ${id} <task> or /pstack-${id} <task>`)
  skill('pstack', 'Show help or run one workflow', [
    'Use the first word after pstack as the operation. Treat the remaining text as the task, never as shell input. Run only the matching section. For help, empty or unknown operations, list the menu without calling tools.',
    menu.join('\n'), ...sections,
  ].join('\n\n'))
  return files
}

export function build(dir: string, check: boolean) {
  const files = render()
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
  build(resolve(root, 'dist/pstack'), check)
  console.log(`${check ? 'Verified' : 'Built'} pstack ${version} in dist/pstack`)
}
