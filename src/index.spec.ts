import { fizzbuzz } from './fizzbuzz'

describe('fizzbuzz', () => {
  it('returns a string', () => {
    expect(typeof fizzbuzz(11)).toBe('string')
  })
  it('returns Fizz', () => {
    expect(fizzbuzz(3)).toBe('Fizz')
  })
  it('returns Buzz', () => {
    expect(fizzbuzz(5)).toBe('Buzz')
  })
})
