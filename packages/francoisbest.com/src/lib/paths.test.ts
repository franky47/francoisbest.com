import { afterEach, describe, expect, test, vi } from 'vitest'
import { url } from './paths'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('paths', () => {
  test('url generates correct URLs', () => {
    vi.stubEnv('DEPLOYMENT_URL', 'example.com')
    expect(url('/posts')).toEqual('https://example.com/posts')
  })
})
