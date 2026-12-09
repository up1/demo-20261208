import { BarChart3, CheckCircle2, ChevronRight, CircleAlert, RotateCcw, ScanLine } from 'lucide-react'
import SlipHeader from '../../components/SlipHeader'
import SlipPreviewPanel from './SlipPreviewPanel'
import SlipReviewForm from './SlipReviewForm'
import { useSlipReview } from './useSlipReview'
import './slip-review.css'

export default function SlipReviewPage() {
  const review = useSlipReview()
  const { selectedFile, previewUrl, zoomed, loading, ready, submitted, errorMessage } = review
  const step = submitted ? 4 : ready ? 3 : loading ? 2 : 1
  const steps = ['อัปโหลดไฟล์', 'อ่านข้อมูลสลิป', 'ตรวจสอบและอนุมัติ', 'แสดงผลในแดชบอร์ด']
  return (
    <div className="slip-page min-h-screen">
      <SlipHeader />
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#d7c3b3] pb-5 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <h1 tabIndex={-1} className="mb-1 text-[28px] font-semibold leading-9 text-[#1b1c1a]">บันทึกสลิปรายรับรายจ่าย</h1>
            <p className="max-w-[650px] text-[15px] leading-6 text-[#524438]">อัปโหลดภาพสลิปโอนเงิน ระบบจะอ่านข้อมูลอัตโนมัติเพื่อให้คุณตรวจสอบ แก้ไข และอนุมัติบันทึกเข้าแดชบอร์ด</p>
          </div>
          <ol aria-label="ขั้นตอนการบันทึกสลิป" className="flex flex-wrap items-center gap-2">
            {steps.map((label, index) => (
              <li key={label} aria-current={step === index + 1 ? 'step' : undefined} className={`step-pill ${step > index + 1 || submitted ? 'step-complete' : step === index + 1 ? 'step-current' : 'step-pending'}`}>
                {step > index + 1 || submitted ? <CheckCircle2 size={15} aria-hidden="true" /> : index === 3 ? <BarChart3 size={15} aria-hidden="true" /> : <ScanLine size={15} aria-hidden="true" />}
                <span>{index + 1}. {label}</span>
              </li>
            ))}
          </ol>
        </div>
        {submitted && (
          <div className="flex flex-col justify-between gap-4 rounded border border-[#1d6350] bg-[#e3f3ed] p-4 sm:flex-row sm:items-center" role="status">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="shrink-0 text-[#0f3d31]" size={24} aria-hidden="true" />
              <p className="font-semibold text-[#0f3d31]">อนุมัติและบันทึกรายการเรียบร้อยแล้ว</p>
            </div>
            <a className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded bg-[#1d6350] px-4 text-sm font-semibold text-white no-underline" href="#dashboard">ดูผลลัพธ์ในแดชบอร์ด<ChevronRight size={17} aria-hidden="true" /></a>
          </div>
        )}
        {errorMessage && (
          <div className="flex flex-wrap items-center gap-3 rounded border border-[#ba1a1a] bg-[#ffdad6] p-3.5 text-sm text-[#93000a]" role="alert">
            <CircleAlert className="shrink-0" size={19} aria-hidden="true" /><p className="min-w-0 flex-1">{errorMessage}</p>
            {selectedFile && !ready && !loading && <button className="secondary-action" type="button" onClick={() => void review.acceptFile(selectedFile)}><RotateCcw size={16} aria-hidden="true" />ลองอีกครั้ง</button>}
          </div>
        )}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <SlipPreviewPanel selectedFile={selectedFile} previewUrl={previewUrl} zoomed={zoomed} onToggleZoom={review.onToggleZoom} onFileSelect={review.acceptFile} />
          <SlipReviewForm review={review} />
        </div>
      </main>
    </div>
  )
}