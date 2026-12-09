import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  List,
  ReceiptText,
  ScanLine,
} from 'lucide-react'
import SlipPreviewPanel from './SlipPreviewPanel'
import SlipReviewForm from './SlipReviewForm'
import { DEFAULT_FORM_VALUES, type FormField, type TransactionType } from './slipReviewModel'
import './slip-review.css'

function SlipReviewPage() {
  const [values, setValues] = useState(DEFAULT_FORM_VALUES)
  const [transactionType, setTransactionType] = useState<TransactionType>('expense')
  const [approved, setApproved] = useState(true)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const previewUrlRef = useRef<string | null>(null)

  useEffect(() => () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
  }, [])

  const updateField = (field: FormField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setSubmitted(false)
  }

  const acceptFile = (file?: File) => {
    if (!file) return

    const validMimeType = ['image/jpeg', 'image/png'].includes(file.type)
    const validExtension = /\.(jpe?g|png)$/i.test(file.name)
    if (!validMimeType && !(file.type === '' && validExtension)) {
      setErrorMessage('รูปแบบไฟล์ไม่ถูกต้อง กรุณาเลือกไฟล์ JPG หรือ PNG เท่านั้น')
      setSubmitted(false)
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('ไฟล์มีขนาดใหญ่เกิน 10 MB กรุณาย่อขนาดภาพก่อนอัปโหลด')
      setSubmitted(false)
      return
    }

    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    const nextPreviewUrl = URL.createObjectURL(file)
    previewUrlRef.current = nextPreviewUrl
    setPreviewUrl(nextPreviewUrl)
    setSelectedFile(file)
    setErrorMessage('')
    setSubmitted(false)
  }

  const resetForm = () => {
    setValues(DEFAULT_FORM_VALUES)
    setTransactionType('expense')
    setApproved(true)
    setErrorMessage('')
    setSubmitted(false)
    setZoomed(false)
    setSelectedFile(null)
    setPreviewUrl(null)
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = null
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!approved) {
      setErrorMessage('กรุณาติ๊กยืนยันความถูกต้องของข้อมูลก่อนบันทึกรายการ')
      setSubmitted(false)
      return
    }
    setErrorMessage('')
    setSubmitted(true)
  }

  return (
    <div className="slip-page min-h-screen">
      <header className="sticky top-0 z-30 border-b border-[#d7c3b3] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-6">
            <a className="flex shrink-0 items-center gap-2 text-[#1b1c1a] no-underline" href="#review-form">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-[#7b4400] text-white">
                <ReceiptText size={19} aria-hidden="true" />
              </span>
              <span className="text-base font-semibold">SlipLedger</span>
            </a>
            <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 md:flex">
              <a className="inline-flex min-h-10 items-center gap-2 rounded bg-[#f4dfce] px-3 text-sm font-semibold text-[#1b1c1a] no-underline" href="#review-form" aria-current="page">
                <ScanLine size={17} aria-hidden="true" />อัปโหลดและตรวจสลิป
              </a>
              <a className="inline-flex min-h-10 items-center gap-2 rounded px-3 text-sm text-[#524438] no-underline transition hover:bg-[#f4f4f0] hover:text-[#1b1c1a]" href="#dashboard-step">
                <BarChart3 size={17} aria-hidden="true" />แดชบอร์ดสรุปยอด
              </a>
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden rounded-full border border-[#d7c3b3] bg-[#f4f4f0] px-2.5 py-1 font-mono text-xs text-[#524438] sm:inline-flex">ธ.ค. 2569</span>
            <a className="inline-flex min-h-10 items-center gap-2 rounded border border-[#d7c3b3] bg-white px-3 text-sm font-semibold text-[#1b1c1a] no-underline transition hover:bg-[#f4f4f0]" href="#review-form">
              <List size={17} aria-hidden="true" /><span className="hidden sm:inline">ดูรายการทั้งหมด</span><span className="sm:hidden">รายการ</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[#d7c3b3] pb-5 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <h1 className="mb-1 text-[26px] font-semibold leading-tight text-[#1b1c1a] sm:text-[30px]">บันทึกสลิปรายรับรายจ่าย</h1>
            <p className="max-w-[650px] text-sm leading-6 text-[#524438] sm:text-[15px]">อัปโหลดภาพสลิปโอนเงิน ระบบจะอ่านข้อมูลอัตโนมัติเพื่อให้คุณตรวจสอบ แก้ไข และอนุมัติบันทึกเข้าแดชบอร์ด</p>
          </div>
          <ol aria-label="ขั้นตอนการบันทึกสลิป" className="flex flex-wrap items-center gap-2">
            <li className="step-pill step-complete"><CheckCircle2 size={15} aria-hidden="true" /><span>1. อัปโหลดไฟล์</span></li>
            <li className="step-divider" aria-hidden="true">/</li>
            <li className="step-pill step-complete"><CheckCircle2 size={15} aria-hidden="true" /><span>2. อ่านข้อมูลสลิป</span></li>
            <li className="step-divider" aria-hidden="true">/</li>
            <li className="step-pill step-current" aria-current="step"><ScanLine size={15} aria-hidden="true" /><span>3. ตรวจสอบและอนุมัติ</span></li>
            <li className="step-divider hidden sm:inline" aria-hidden="true">/</li>
            <li id="dashboard-step" className={`step-pill ${submitted ? 'step-complete' : 'step-pending'}`}>
              {submitted ? <CheckCircle2 size={15} aria-hidden="true" /> : <BarChart3 size={15} aria-hidden="true" />}
              <span>4. แสดงผลในแดชบอร์ด</span>
            </li>
          </ol>
        </div>

        {submitted && (
          <div className="flex flex-col justify-between gap-4 rounded border border-[#1d6350] bg-[#e3f3ed] p-4 sm:flex-row sm:items-center" role="status">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="shrink-0 text-[#0f3d31]" size={24} aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#0f3d31]">อนุมัติและบันทึกรายการเข้าระบบเรียบร้อยแล้ว</p>
                <p className="text-sm text-[#0f3d31]">ยอดเงินถูกอัปเดตไปยังแดชบอร์ดสรุปผลประจำเดือนธันวาคม 2569</p>
              </div>
            </div>
            <a className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded bg-[#1d6350] px-4 text-sm font-semibold text-white no-underline transition hover:bg-[#0f3d31]" href="#dashboard-step">
              ดูผลลัพธ์ในแดชบอร์ด<ChevronRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-start gap-3 rounded border border-[#ba1a1a] bg-[#ffdad6] p-3.5 text-sm text-[#93000a]" role="alert">
            <CircleAlert className="mt-0.5 shrink-0" size={19} aria-hidden="true" />
            <p>{errorMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <SlipPreviewPanel
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            zoomed={zoomed}
            onToggleZoom={() => setZoomed((current) => !current)}
            onFileSelect={acceptFile}
          />
          <SlipReviewForm
            values={values}
            transactionType={transactionType}
            approved={approved}
            onFieldChange={updateField}
            onTransactionTypeChange={(type) => { setTransactionType(type); setSubmitted(false) }}
            onApprovalChange={(checked) => { setApproved(checked); setErrorMessage(''); setSubmitted(false) }}
            onReset={resetForm}
            onSubmit={handleSubmit}
          />
        </div>
      </main>
    </div>
  )
}

export default SlipReviewPage