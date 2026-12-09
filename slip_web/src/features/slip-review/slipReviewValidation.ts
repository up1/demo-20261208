import type { FormField, FormValues } from './slipReviewModel'

export const CATEGORIES = ['อาหารและเครื่องดื่ม', 'ค่าเดินทาง', 'อุปกรณ์และซอฟต์แวร์', 'ค่าสาธารณูปโภค', 'รายรับฟรีแลนซ์', 'เงินเดือน / โบนัส']
export type FieldErrors = Partial<Record<FormField, string>>

export function validateFile(file?: File): string {
  if (!file || !file.size || file.size > 10 * 1024 * 1024 ||
    !(['image/jpeg', 'image/png'].includes(file.type) || (!file.type && /\.(jpe?g|png)$/i.test(file.name)))) {
    return 'Must be a valid image file (jpg, png) and <=10mb'
  }
  return ''
}

export function isCurrency(value: string): boolean {
  return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value) &&
    Number.isSafeInteger(toMinorUnits(value))
}

export function toMinorUnits(value: string): number {
  const [whole, fraction = ''] = value.replaceAll(',', '').split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export function isDateTime(value: string): boolean {
  const match = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})(?: น\.)?$/.exec(value)
  if (!match) return false
  const [, dayText, monthText, yearText, hourText, minuteText] = match
  const [day, month, year, hour, minute] = [dayText, monthText, yearText, hourText, minuteText].map(Number)
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return year > 0 && month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1] && hour < 24 && minute < 60
}

export function validateValues(values: FormValues): FieldErrors {
  const errors: FieldErrors = {}
  if (!isCurrency(values.amount)) errors.amount = 'Must be a valid currency format'
  if (!isDateTime(values.dateTime)) errors.dateTime = 'Must be a valid date and time'
  for (const field of ['payee', 'bank', 'reference'] as const) {
    if (!values[field].trim()) errors[field] = 'Cannot be empty'
  }
  if (!CATEGORIES.includes(values.category)) errors.category = 'Must be a valid category'
  return errors
}