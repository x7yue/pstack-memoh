import { expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { build, render } from '../src/build'
import { workflows } from '../src/workflows'

test('reproducible schema 2 app with four skills', () => {
  const files = render()
  expect([...files]).toEqual([...render()])
  expect(Bun.YAML.parse(files.get('app.yaml')!)).toMatchObject({ id: 'pstack', schema_version: '2' })
  expect(files.size).toBe(9)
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
