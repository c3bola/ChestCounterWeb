import { describe, expect, it } from 'vitest'
import { numberFormatter } from './formatters'

describe('numberFormatter', () => {
  it('formats counts using Brazilian Portuguese conventions', () => {
    expect(numberFormatter.format(1234567)).toBe('1.234.567')
  })
})
