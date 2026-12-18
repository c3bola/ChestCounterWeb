import { describe, expect, it } from 'vitest'
import { containerCategoryLabel } from './containerCategoryLabel'
import { playlistLabel } from './playlistLabel'

describe('player display labels', () => {
  it('uses localized labels for known container categories', () => {
    expect(containerCategoryLabel('standard_chest')).toBe('Baú padrão')
  })

  it('formats unknown container categories without losing their identifier', () => {
    expect(containerCategoryLabel('new-category')).toBe('new category')
  })

  it('returns a fallback label when the playlist is missing', () => {
    expect(playlistLabel(null)).toBe('Não informada')
  })

  it('formats unknown playlist identifiers without losing their identifier', () => {
    expect(playlistLabel('Playlist_New_Mode')).toBe('Playlist New Mode')
  })
})
