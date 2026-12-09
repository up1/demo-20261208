import type { FormValues, TransactionType } from '../slip-review/slipReviewModel'
import { validateValues } from '../slip-review/slipReviewValidation'

export interface SlipRecord extends FormValues {
  id: string
  transactionType: TransactionType
  createdAt: string
}

export const RECORDS_KEY = 'slipledger.records.v1'

export function readRecords(storage: Pick<Storage, 'getItem'> = localStorage): SlipRecord[] {
  const raw = storage.getItem(RECORDS_KEY)
  if (!raw) return []
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed) || !parsed.every((record) => {
    if (!record || typeof record !== 'object') return false
    const fields = ['id', 'createdAt', 'amount', 'dateTime', 'payee', 'category', 'bank', 'reference', 'note']
    return fields.every((field) => typeof record[field] === 'string') &&
      (record.transactionType === 'income' || record.transactionType === 'expense') &&
      Object.keys(validateValues(record)).length === 0
  })) throw new Error('ข้อมูลที่บันทึกในเบราว์เซอร์ไม่ถูกต้อง กรุณาตรวจสอบพื้นที่จัดเก็บ')
  return parsed
}

export function saveRecord(record: SlipRecord, storage: Pick<Storage, 'getItem' | 'setItem'> = localStorage): void {
  const records = readRecords(storage)
  const next = [...records.filter((existing) => existing.id !== record.id), record]
  storage.setItem(RECORDS_KEY, JSON.stringify(next))
}