const playlistLabels: Record<string, string> = {
  Playlist_NoBuildBR_Squad: 'Trocação esquadrões',
  Playlist_NoBuildBR_Trio: 'Trocação trios',
  Playlist_NoBuildBR_Duo: 'Trocação duplas',
}

/** Converts known playlist identifiers to labels and preserves unknown identifiers readably. */
export function playlistLabel(playlist: string | null): string {
  if (playlist === null) return 'Não informada'
  return playlistLabels[playlist] ?? playlist.replace(/[_-]+/g, ' ')
}
