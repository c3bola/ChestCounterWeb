import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AnalyticsApiError, getAnalyticsHome } from './analytics'

const fetchMock = vi.fn<typeof fetch>()
const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL || 'https://api.fortcards.me/api/v1/'
).replace(/\/+$/, '')

const homeResponse = {
  success: true,
  data: {
    totals: {
      identified_players: 1,
      matches_recorded: 2,
      container_interactions_observed: 3,
      treasure_events_observed: 4,
    },
    observed_interaction_ranking: [{
      position: 1,
      player_id: 42,
      display_name: 'TestPlayer',
      matches_played: 2,
      container_interactions_observed: 3,
      treasure_events_observed: 4,
    }],
    recent_activity: [],
  },
}

describe('getAnalyticsHome', () => {
  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('decodes dashboard totals and ranking from a successful response', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(homeResponse), { status: 200 }))

    const result = await getAnalyticsHome(7)

    expect(result.totals.identified_players).toBe(1)
    expect(result.observed_interaction_ranking[0]).toMatchObject({
      player_id: 42,
      container_interactions_observed: 3,
    })
    expect(fetchMock).toHaveBeenCalledWith(
      `${apiBaseUrl}/analytics/screens/home?limit=7`,
      { headers: { Accept: 'application/json' } },
    )
  })

  it('rejects an invalid response envelope', async () => {
    fetchMock.mockResolvedValue(new Response('{"success":false}', { status: 200 }))

    await expect(getAnalyticsHome()).rejects.toThrow(TypeError)
  })

  it('preserves the analytics-specific error for unauthorized responses', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401, statusText: 'Unauthorized' }))

    await expect(getAnalyticsHome()).rejects.toBeInstanceOf(AnalyticsApiError)
  })

  it('rejects an out-of-range activity limit without making a request', async () => {
    await expect(getAnalyticsHome(101)).rejects.toThrow(RangeError)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
