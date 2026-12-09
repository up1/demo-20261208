import { ArrowDownLeft, ArrowUpRight, BadgeCheck, CheckCircle2, LoaderCircle, RotateCcw } from 'lucide-react'
import SlipReviewFields from './SlipReviewFields'
import type { useSlipReview } from './useSlipReview'

interface SlipReviewFormProps {
  review: ReturnType<typeof useSlipReview>
}

export default function SlipReviewForm({ review }: SlipReviewFormProps) {
  const { values, errors, transactionType, approved, ready, loading, submitted } = review
  return (
    <section aria-labelledby="review-title" className="lg:col-span-7">
      <article className="rounded border border-[#d7c3b3] bg-white p-4 sm:p-6">
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[#d7c3b3] pb-4">
          <div>
            <h2 id="review-title" className="text-lg font-semibold leading-7 text-[#1b1c1a] sm:text-xl">ตรวจสอบและแก้ไขข้อมูลจากสลิป</h2>
            <p className="mt-1 text-sm leading-5 text-[#524438]">คุณสามารถปรับแก้ข้อมูลได้ทุกช่องก่อนอนุมัติ</p>
          </div>
          <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-[#e3f3ed] px-2.5 py-1 text-xs font-medium text-[#0f3d31]">
            {loading ? <LoaderCircle className="animate-spin" size={15} aria-hidden="true" /> : <BadgeCheck size={15} aria-hidden="true" />}
            {loading ? 'กำลังอ่านข้อมูลสลิป' : ready ? 'อ่านข้อมูลสำเร็จ' : 'รออัปโหลดสลิป'}
          </span>
        </header>
        <form id="review-form" aria-labelledby="review-title" noValidate onSubmit={review.handleSubmit} aria-busy={loading}>
          <div className="sr-only" role="status">{Object.values(errors).filter(Boolean).join('. ')}</div>
          <fieldset disabled={!ready || loading} className="flex min-w-0 flex-col gap-5 border-0 p-0">
            <legend className="sr-only">ข้อมูลรายการ</legend>
            <fieldset className="min-w-0 border-0 p-0">
              <legend className="mb-2 text-sm font-semibold text-[#1b1c1a]">ประเภทรายการ</legend>
              <div className="grid grid-cols-2 gap-2">
                <label className={`transaction-choice ${transactionType === 'expense' ? 'transaction-expense-active' : ''}`}>
                  <input className="sr-only" type="radio" name="transactionType" value="expense" checked={transactionType === 'expense'} onChange={() => review.onTransactionTypeChange('expense')} />
                  <ArrowUpRight size={18} aria-hidden="true" />รายจ่าย (เงินออก)
                </label>
                <label className={`transaction-choice ${transactionType === 'income' ? 'transaction-income-active' : ''}`}>
                  <input className="sr-only" type="radio" name="transactionType" value="income" checked={transactionType === 'income'} onChange={() => review.onTransactionTypeChange('income')} />
                  <ArrowDownLeft size={18} aria-hidden="true" />รายรับ (เงินเข้า)
                </label>
              </div>
            </fieldset>
            <SlipReviewFields values={values} errors={errors} onFieldChange={review.updateField} onBlur={review.onBlur} />
            <label className="approval-row">
              <input id="approve-checkbox" type="checkbox" name="approved" required checked={approved} onChange={(event) => review.onApprovalChange(event.currentTarget.checked)} />
              <span>ยืนยันว่าข้อมูลยอดเงิน ประเภท และวันที่ตรงกับภาพสลิปต้นฉบับ และพร้อมบันทึกรายการเข้าสู่ระบบบัญชี</span>
            </label>
          </fieldset>
          <footer className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-[#d7c3b3] pt-4">
            <button className="secondary-action" type="button" disabled={!ready || loading} onClick={review.resetForm}>
              <RotateCcw size={16} aria-hidden="true" />คืนค่าที่อ่านได้
            </button>
            <button className="primary-action" type="submit" disabled={loading || submitted}>
              <CheckCircle2 size={18} aria-hidden="true" />{submitted ? 'บันทึกรายการแล้ว' : 'อนุมัติและบันทึกรายการ'}
            </button>
          </footer>
        </form>
      </article>
    </section>
  )
}