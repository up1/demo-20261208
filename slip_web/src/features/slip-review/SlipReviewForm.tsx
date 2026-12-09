import type { FormEvent } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  RotateCcw,
  ScanLine,
} from 'lucide-react'
import type { FormField, FormValues, TransactionType } from './slipReviewModel'

const CATEGORIES = [
  'อาหารและเครื่องดื่ม',
  'ค่าเดินทาง',
  'อุปกรณ์และซอฟต์แวร์',
  'ค่าสาธารณูปโภค',
  'รายรับฟรีแลนซ์',
  'เงินเดือน / โบนัส',
]

interface SlipReviewFormProps {
  values: FormValues
  transactionType: TransactionType
  approved: boolean
  onFieldChange: (field: FormField, value: string) => void
  onTransactionTypeChange: (type: TransactionType) => void
  onApprovalChange: (approved: boolean) => void
  onReset: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function SlipReviewForm({
  values,
  transactionType,
  approved,
  onFieldChange,
  onTransactionTypeChange,
  onApprovalChange,
  onReset,
  onSubmit,
}: SlipReviewFormProps) {
  return (
    <section aria-labelledby="review-title" className="lg:col-span-7">
      <article className="rounded border border-[#d7c3b3] bg-white p-4 sm:p-6">
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[#d7c3b3] pb-4">
          <div>
            <h2 id="review-title" className="text-lg font-semibold leading-7 text-[#1b1c1a] sm:text-xl">ตรวจสอบและแก้ไขข้อมูลจากสลิป</h2>
            <p className="mt-1 text-sm leading-5 text-[#524438]">ระบบ OCR ดึงข้อมูลจากสลิปอัตโนมัติ คุณสามารถปรับแก้ได้ทุกช่องก่อนอนุมัติ</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f3ed] px-2.5 py-1 text-xs font-medium text-[#0f3d31]">
            <BadgeCheck size={15} aria-hidden="true" />อ่านข้อมูลสำเร็จ 98%
          </span>
        </header>

        <form id="review-form" className="flex flex-col gap-5" onSubmit={onSubmit}>
          <fieldset className="min-w-0 border-0 p-0">
            <legend className="mb-2 text-sm font-semibold text-[#1b1c1a]">ประเภทรายการ</legend>
            <div className="grid grid-cols-2 gap-2">
              <label className={`transaction-choice ${transactionType === 'expense' ? 'transaction-expense-active' : ''}`}>
                <input className="sr-only" type="radio" name="transactionType" value="expense" checked={transactionType === 'expense'} onChange={() => onTransactionTypeChange('expense')} />
                <ArrowUpRight size={18} aria-hidden="true" />รายจ่าย (เงินออก)
              </label>
              <label className={`transaction-choice ${transactionType === 'income' ? 'transaction-income-active' : ''}`}>
                <input className="sr-only" type="radio" name="transactionType" value="income" checked={transactionType === 'income'} onChange={() => onTransactionTypeChange('income')} />
                <ArrowDownLeft size={18} aria-hidden="true" />รายรับ (เงินเข้า)
              </label>
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="form-field" htmlFor="field-amount">
              <span>จำนวนเงิน (บาท)</span>
              <span className="field-with-icon">
                <span className="field-icon" aria-hidden="true">฿</span>
                <input id="field-amount" name="amount" type="text" inputMode="decimal" pattern="[0-9]{1,3}(,[0-9]{3})*(\.[0-9]{1,2})?|[0-9]+(\.[0-9]{1,2})?" required value={values.amount} onChange={(event) => onFieldChange('amount', event.currentTarget.value)} />
              </span>
            </label>
            <label className="form-field" htmlFor="field-datetime">
              <span>วันที่และเวลาที่โอน</span>
              <input id="field-datetime" name="dateTime" type="text" required value={values.dateTime} onChange={(event) => onFieldChange('dateTime', event.currentTarget.value)} />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="form-field" htmlFor="field-payee">
              <span>ชื่อผู้รับ / ร้านค้า</span>
              <input id="field-payee" name="payee" type="text" required value={values.payee} onChange={(event) => onFieldChange('payee', event.currentTarget.value)} />
            </label>
            <label className="form-field" htmlFor="field-category">
              <span>หมวดหมู่</span>
              <select id="field-category" name="category" value={values.category} onChange={(event) => onFieldChange('category', event.currentTarget.value)}>
                {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="form-field" htmlFor="field-bank">
              <span>ธนาคาร / ช่องทาง</span>
              <input id="field-bank" name="bank" type="text" value={values.bank} onChange={(event) => onFieldChange('bank', event.currentTarget.value)} />
            </label>
            <label className="form-field" htmlFor="field-reference">
              <span>เลขที่อ้างอิงสลิป</span>
              <input id="field-reference" name="reference" type="text" className="font-mono text-sm" value={values.reference} onChange={(event) => onFieldChange('reference', event.currentTarget.value)} />
            </label>
          </div>

          <label className="form-field" htmlFor="field-note">
            <span>บันทึกช่วยจำ (ถ้ามี)</span>
            <input id="field-note" name="note" type="text" placeholder="เพิ่มรายละเอียดเพิ่มเติม เช่น ชื่อโปรเจกต์ หรือเลขใบเสร็จ" value={values.note} onChange={(event) => onFieldChange('note', event.currentTarget.value)} />
          </label>

          <label className="approval-row">
            <input type="checkbox" name="approved" checked={approved} onChange={(event) => onApprovalChange(event.currentTarget.checked)} />
            <span>ยืนยันว่าข้อมูลยอดเงิน ประเภท และวันที่ตรงกับภาพสลิปต้นฉบับ และพร้อมบันทึกรายการเข้าสู่ระบบบัญชี</span>
          </label>

          <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-[#d7c3b3] pt-4">
            <button className="secondary-action" type="button" onClick={onReset}>
              <RotateCcw size={16} aria-hidden="true" />คืนค่าที่อ่านได้
            </button>
            <button className="primary-action" type="submit">
              <CheckCircle2 size={18} aria-hidden="true" />อนุมัติและบันทึกรายการ
            </button>
          </footer>
        </form>
      </article>
      <p className="mt-3 flex items-center gap-2 px-1 text-xs text-[#524438]">
        <ScanLine size={15} aria-hidden="true" />ข้อมูลตัวอย่างจากการอ่านสลิปอัตโนมัติ โปรดตรวจสอบก่อนบันทึก
      </p>
    </section>
  )
}

export default SlipReviewForm