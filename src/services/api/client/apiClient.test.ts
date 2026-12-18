import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { requestJson } from './apiClient'

const fetchMock = vi.fn<typeof fetch>()
const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL || 'https://api.fortcards.me/api/v1/'
).replace(/\/+$/, '')

describe('requestJson', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('requests JSON from the configured API base URL', async () => {
    fetchMock.mockResolvedValue(new Response('{"ok":true}', { status: 200 }))

    await expect(requestJson('/health')).resolves.toEqual({ ok: true })

    expect(fetchMock).toHaveBeenCalledWith(
      `${apiBaseUrl}/health`,
      { headers: { Accept: 'application/json' } },
    )
  })

  it('includes the endpoint and network error in communication failures', async () => {
    fetchMock.mockRejectedValue(new TypeError('Connection refused'))

    await expect(requestJson('/health'))
      .rejects.toThrow('Falha de comunicação com a API em /health: Connection refused')
  })

  it('uses the supplied error factory for unsuccessful HTTP responses', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 403, statusText: 'Forbidden' }))
    const httpError = new Error('Domain-specific HTTP failure')

    await expect(requestJson('/health', () => httpError)).rejects.toBe(httpError)
  })
})
