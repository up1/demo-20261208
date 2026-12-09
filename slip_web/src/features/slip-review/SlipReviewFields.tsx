import type { ChangeEvent } from 'react'
import type { FormField, FormValues } from './slipReviewModel'
import { CATEGORIES, type FieldErrors } from './slipReviewValidation'

interface SlipReviewFieldsProps {
  values: FormValues
  errors: FieldErrors
  onFieldChange: (field: FormField, value: string) => void
  onBlur: (field: FormField) => void
}

const FIELDS: { field: FormField; label: string }[] = [
  { field: 'amount', label: 'จำนวนเงิน (บาท)' },
  { field: 'dateTime', label: 'วันที่และเวลาที่โอน' },
  { field: 'payee', label: 'ชื่อผู้รับ / ร้านค้า' },
  { field: 'category', label: 'หมวดหมู่' },
  { field: 'bank', label: 'ธนาคาร / ช่องทาง' },
  { field: 'reference', label: 'เลขที่อ้างอิงสลิป' },
  { field: 'note', label: 'บันทึกช่วยจำ (ถ้ามี)' },
]

export default function SlipReviewFields({ values, errors, onFieldChange, onBlur }: SlipReviewFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {FIELDS.map(({ field, label }) => {
        const common = {
          id: `field-${field}`, name: field, value: values[field], required: field !== 'note',
          'aria-invalid': !!errors[field], 'aria-describedby': errors[field] ? `error-${field}` : undefined,
          onBlur: () => onBlur(field),
          onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => onFieldChange(field, event.currentTarget.value),
        }
        return (
          <label key={field} className={`form-field ${field === 'note' ? 'sm:col-span-2' : ''}`} htmlFor={common.id}>
            <span>{label}{field !== 'note' && <span className="ml-1 text-[#93000a]" aria-hidden="true">*</span>}</span>
            {field === 'category' ? (
              <select {...common}>
                <option value="" disabled>เลือกหมวดหมู่</option>
                {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            ) : (
              <span className={field === 'amount' ? 'field-with-icon' : ''}>
                {field === 'amount' && <span className="field-icon" aria-hidden="true">฿</span>}
                <input {...common} type="text" inputMode={field === 'amount' ? 'decimal' : 'text'}
                  className={['amount', 'dateTime', 'reference'].includes(field) ? 'font-mono' : ''}
                  placeholder={field === 'dateTime' ? 'DD/MM/YYYY HH:mm' : undefined}
                  spellCheck={field === 'reference' ? false : undefined} />
              </span>
            )}
            <span id={`error-${field}`} className="field-error min-h-4 leading-4">{errors[field] || ''}</span>
          </label>
        )
      })}
    </div>
  )
}