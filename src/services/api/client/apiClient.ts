/** Shared transport for the public FNBR API. Domain modules keep their own response decoders. */
const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL || 'https://api.fortcards.me/api/v1/'
).replace(/\/+$/, '')

/**
 * Fetches and parses a JSON API response using the shared base URL and headers.
 * Network failures include endpoint context; callers can preserve domain-specific HTTP errors.
 *
 * @param endpoint API path, including any query string.
 * @param createHttpError Maps a non-success response to the error expected by the API domain.
 * @returns The decoded JSON payload, which domain services validate against their response schema.
 */
export async function requestJson(
  endpoint: string,
  createHttpError: (response: Response) => Error = (response) => new Error(
    `Falha HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''} em ${endpoint}.`,
  ),
): Promise<unknown> {
  let response: Response

  try {
    response = await fetch(`${apiBaseUrl}${endpoint}`, {
      headers: { Accept: 'application/json' },
    })
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error)
    throw new Error(`Falha de comunicação com a API em ${endpoint}: ${detail}`)
  }

  if (!response.ok) throw createHttpError(response)
  return response.json()
}
