import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { build, pack } from './build'

// Build a fixture for the official skill_pack adapter, never a production registry.
build(resolve(import.meta.dir, '../skills'), true, true)
const folder = mkdtempSync(join(tmpdir(), 'pstack-registry-'))
const registry = join(folder, 'pstack')
mkdirSync(registry)
build(join(registry, 'source/skills'), false, true)
writeFileSync(join(registry, 'registry.yaml'), Bun.YAML.stringify(pack(), null, 2) + '\n')
console.log(registry)
