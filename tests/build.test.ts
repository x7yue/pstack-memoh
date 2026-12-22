import { expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build, pack, render } from '../src/build'
import { workflows } from '../src/workflows'

test('reproducible schema 2 app with five independently licensed skills', () => {
  const files = render()
  expect([...files]).toEqual([...render()])
  expect(Bun.YAML.parse(files.get('app.yaml')!)).toMatchObject({ id: 'pstack', schema_version: '2' })
  const paths = ['pstack', 'pstack-architect', 'pstack-poteto-mode', 'pstack-swarm', 'pstack-tdd'].map(id => `skills/${id}`)
  expect(pack().adapter.skills).toEqual(paths)
  expect(pack().adapter.type).toBe('skill_pack')
  for (const path of paths) {
    expect(files.get(`${path}/LICENSE`)).toContain('Lauren Tan')
    expect(files.get(`${path}/SKILL.md`)).toContain(`name: ${path.slice(7)}\n`)
  }
})

for (const id of ['pstack', 'pstack-poteto-mode']) {
  test(`${id} resolves every playbook and role inside its own folder`, () => {
    const files = render()
    const body = files.get(`skills/${id}/SKILL.md`)!
    expect(body).toContain(`resolve exactly ${id} using list_skills`)
    const refs = body.match(/references\/(?:playbooks|roles)\/[a-z-]+\.md/g) ?? []
    expect(new Set(refs).size).toBe(6)
    for (const ref of refs) {
      expect(files.get(`skills/${id}/${ref}`)).toContain(`# ${ref.slice(11)} · ${pack().adapter.app.version}`)
    }
  })
}

test('standalone skills need no app manifest and stale references fail checks', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pstack-only-'))
  try {
    build(dir, false, true)
    build(dir, true, true)
    expect(Bun.file(join(dir, 'app.yaml')).size).toBe(0)
    writeFileSync(join(dir, 'pstack/references/playbooks/bug-fix.md'), 'changed')
    expect(() => build(dir, true, true)).toThrow('Stale')
  } finally {
    rmSync(dir, { recursive: true })
  }
})

for (const [name, flow] of Object.entries(workflows)) {
  test(`standalone ${name} matches core`, () => {
    const files = render()
    const id = `pstack-${name}`
    const body = files.get(`skills/${id}/SKILL.md`)!
    expect(Bun.YAML.parse(body.split('---')[1]!)).toMatchObject({ name: id })
    expect(body).toContain(flow.steps)
    expect(files.get('skills/pstack/SKILL.md')).toContain(flow.steps)
    expect(files.get(`skills/${id}/LICENSE`)).toContain('Lauren Tan')
  })
}

test('detect drift and refuse to overwrite unrecognized files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pstack-test-'))
  try {
    build(dir, false)
    build(dir, true)
    writeFileSync(join(dir, 'app.yaml'), 'changed')
    expect(() => build(dir, true)).toThrow('Stale')
    writeFileSync(join(dir, 'notes.md'), 'keep')
    expect(() => build(dir, false)).toThrow('Unexpected entry')
  } finally {
    rmSync(dir, { recursive: true })
  }
})
