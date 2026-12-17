import { afterEach, describe, expect, test, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

async function catchAllRules(deploymentUrl: string | undefined) {
  vi.stubEnv('DEPLOYMENT_URL', deploymentUrl)
  const { default: robots } = await import('./robots')
  return [robots().rules].flat().filter(rule => rule.userAgent === '*')
}

describe('robots', () => {
  test('allows crawlers in production', async () => {
    expect(await catchAllRules('francoisbest.com')).toStrictEqual([
      { userAgent: '*', allow: '/' }
    ])
  })

  test.each([
    ['local builds', undefined],
    ['staging', 'next.francoisbest.com'],
    ['the Clever Cloud alias', 'francoisbest-com.cleverapps.io']
  ])('blocks crawlers on %s', async (_, deploymentUrl) => {
    expect(await catchAllRules(deploymentUrl)).toStrictEqual([
      { userAgent: '*', disallow: '/' }
    ])
  })
})
