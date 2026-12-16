import { describe, test, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'

const html = readFileSync('index.html', 'utf8')
const localRefs = [...html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)].map((m) => m[1]).filter((p) => !p.startsWith('http') && !p.startsWith('data:'))

describe('marketing site markup', () => {
  test('has a title, meta viewport and description', () => {
    expect(html).toMatch(/<title>PocketLedger/)
    expect(html).toMatch(/name="viewport" content="[^"]*width=device-width/)
    expect(html).toMatch(/name="description" content=".{20,}"/)
  })

  test('every local asset and stylesheet reference exists on disk', () => {
    for (const ref of localRefs) expect(existsSync(ref), `missing: ${ref}`).toBe(true)
  })

  test('every in-page nav anchor has a matching id', () => {
    const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]))
    for (const a of [...html.matchAll(/href="#([a-z-]+)"/g)].map((m) => m[1])) {
      expect(ids.has(a), `no element with id "${a}"`).toBe(true)
    }
  })

  test('hero copy and footer credit are present', () => {
    expect(html).toContain('Know where every rupee goes')
    expect(html).toContain('Kunal Vaidya')
  })
})
