import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { identities, navLinks, profile, projects, skills } from './cosmos'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const publicFile = (file) => resolve(root, 'public', file.replace(/^\/+/, ''))

describe('profile', () => {
  it('has a reachable-looking identity and no private data', () => {
    expect(profile.name).toBeTruthy()
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)
    expect(profile.phone).toBeUndefined()
    expect(profile.github).toBe('https://github.com/MrNayekOfficial')
    expect(profile.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\//)
  })

  it('ships the résumé PDF', () => {
    expect(existsSync(publicFile(profile.resume))).toBe(true)
  })
})

describe('navigation', () => {
  it('has unique ids and indexes', () => {
    expect(new Set(navLinks.map((l) => l.id)).size).toBe(navLinks.length)
    expect(new Set(navLinks.map((l) => l.index)).size).toBe(navLinks.length)
  })

  it('covers every rendered section in order', () => {
    expect(navLinks.map((l) => l.id)).toEqual([
      'home', 'identity', 'about', 'skills', 'protocol',
      'projects', 'signal', 'journey', 'contact',
    ])
  })
})

describe('projects', () => {
  it('has unique titles, source URLs and valid types', () => {
    expect(new Set(projects.map((p) => p.title)).size).toBe(projects.length)
    expect(new Set(projects.map((p) => p.url)).size).toBe(projects.length)
    for (const project of projects) expect(['site', 'tool']).toContain(project.kind)
  })

  it('credits the account that actually owns each repository', () => {
    for (const project of projects) {
      const match = project.url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)$/)
      expect(match, `${project.title} should link to a repository, not a profile`).not.toBeNull()
      expect(match[1]).toBe(project.account)
      expect(identities.some((identity) => identity.id === project.owner)).toBe(true)
    }
  })

  it('points live links at a deployment, never at GitHub', () => {
    for (const project of projects) {
      if (project.live) expect(project.live).not.toContain('github.com')
    }
  })

  it('ships every screenshot it references', () => {
    for (const project of projects) {
      if (project.image) expect(existsSync(publicFile(project.image)), project.image).toBe(true)
    }
  })
})

describe('identities', () => {
  it('only links to HTTPS profiles', () => {
    for (const identity of identities) {
      expect(identity.url).toBe(`https://github.com/${identity.username}`)
      expect(identity.avatar).toMatch(/^avatars\/[a-z]+\.(png|jpg)$/)
      expect(existsSync(publicFile(identity.avatar)), identity.avatar).toBe(true)
      expect(identity.highlights.length).toBeGreaterThan(0)
    }
  })
})

describe('skills', () => {
  it('uses valid groups, levels and evidence', () => {
    for (const skill of skills) {
      expect(['CORE', 'SYSTEMS', 'LAB']).toContain(skill.group)
      expect(skill.level).toBeGreaterThanOrEqual(0)
      expect(skill.level).toBeLessThanOrEqual(100)
      expect(skill.evidence.length).toBeGreaterThan(8)
    }
  })
})
