import { describe, expect, it } from 'vitest'
import { DEFAULT_FORM_VALUES } from './slipReviewModel'
import { api, uploadSlip } from './slipReviewApi'
import { isCurrency, isDateTime, toMinorUnits, validateFile, validateValues } from './slipReviewValidation'
import { readRecords, saveRecord, type SlipRecord } from '../dashboard/slipRecords'

describe('mock upload API', () => {
  const file = new File(['image'], 'slip.png', { type: 'image/png' })
  it('sends multipart data and returns the specified fixture', async () => {
    const interceptor = api.interceptors.request.use((config) => {
      expect(config.url).toBe('/api/upload-slip')
      expect(config.data).toBeInstanceOf(FormData)
      expect(config.data.get('upload file').name).toBe('slip.png')
      return config
    })
    try { expect(await uploadSlip(file)).toEqual(DEFAULT_FORM_VALUES) }
    finally { api.interceptors.request.eject(interceptor) }
  })
  it.each(['400', '500'])('supports deterministic %s responses', async (scenario) => {
    await expect(uploadSlip(file, undefined, scenario)).rejects.toMatchObject({ response: { status: Number(scenario) } })
  })
  it('rejects invalid files and canceled requests', async () => {
    await expect(uploadSlip(new File(['text'], 'slip.txt', { type: 'text/plain' }))).rejects.toMatchObject({ response: { status: 400 } })
    await expect(uploadSlip(file, AbortSignal.abort())).rejects.toMatchObject({ code: 'ERR_CANCELED' })
  })
})

describe('slip validation', () => {
  it.each(['1,450.00', '1450', '0', '0.50', '12.3'])('accepts currency %s', (value) => expect(isCurrency(value)).toBe(true))
  it.each(['', '1,45.00', '1.234', '-5', 'Infinity', '1e3', ' 12', '999999999999999999'])('rejects currency %s', (value) => expect(isCurrency(value)).toBe(false))
  it.each(['07/12/2026 14:32 น.', '29/02/2024 00:00'])('accepts date %s', (value) => expect(isDateTime(value)).toBe(true))
  it.each(['31/02/2026 14:32', '29/02/2025 00:00', '01/13/2026 14:32', '07/12/2026 24:00', '07/12/2026 12:60', 'garbage'])('rejects date %s', (value) => expect(isDateTime(value)).toBe(false))
  it('checks required strings and category, but leaves note optional', () => {
    expect(validateValues({ ...DEFAULT_FORM_VALUES, note: '' })).toEqual({})
    expect(validateValues({ ...DEFAULT_FORM_VALUES, payee: ' ', bank: '', reference: '\t', category: 'other' })).toEqual({ payee: 'Cannot be empty', bank: 'Cannot be empty', reference: 'Cannot be empty', category: 'Must be a valid category' })
  })
  it('validates type and inclusive 10 MiB size boundary', () => {
    expect(validateFile()).not.toBe('')
    expect(validateFile(new File([], 'empty.png', { type: 'image/png' }))).not.toBe('')
    expect(validateFile(new File(['png'], 'file.png', { type: 'text/plain' }))).not.toBe('')
    expect(validateFile(new File(['jpg'], 'file.jpg'))).toBe('')
    expect(validateFile(new File([new Uint8Array(10 * 1024 * 1024)], 'max.png', { type: 'image/png' }))).toBe('')
    expect(validateFile(new File([new Uint8Array(10 * 1024 * 1024 + 1)], 'big.png', { type: 'image/png' }))).not.toBe('')
  })
  it('calculates exact minor units', () => expect(toMinorUnits('1,450.01')).toBe(145001))
})

describe('local records', () => {
  const record: SlipRecord = { ...DEFAULT_FORM_VALUES, id: 'one', createdAt: '2026-12-09', transactionType: 'expense' }
  it('saves edited values and updates the same slip without duplicating', () => {
    let raw: string | null = null
    const storage = { getItem: () => raw, setItem: (_key: string, value: string) => { raw = value } }
    expect(readRecords(storage)).toEqual([])
    saveRecord(record, storage)
    saveRecord({ ...record, amount: '2,000.00', payee: 'Edited' }, storage)
    expect(readRecords(storage)).toEqual([{ ...record, amount: '2,000.00', payee: 'Edited' }])
  })
  it('does not silently overwrite malformed or unavailable storage', () => {
    expect(() => readRecords({ getItem: () => '{broken' })).toThrow()
    expect(() => readRecords({ getItem: () => '[{}]' })).toThrow()
    expect(() => saveRecord(record, { getItem: () => null, setItem: () => { throw new Error('Quota') } })).toThrow('Quota')
  })
})