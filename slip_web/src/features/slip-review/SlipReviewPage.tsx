import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  CloudUpload,
  Image as ImageIcon,
  List,
  ReceiptText,
  RotateCcw,
  ScanLine,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import './slip-review.css'

type TransactionType = 'expense' | 'income'

const INITIAL_FORM = {
  amount: '1,450.00',
  dateTime: '07/12/2026 14:32 น.',
  payee: 'บจก. สตาร์บัคส์ คอฟฟี่ (ประเทศไทย)',
  category: 'อาหารและเครื่องดื่ม',
  bank: 'KBank → PromptPay',
  reference: '014341120321BOR09211',
  note: 'นัดประชุมงานออกแบบระบบกับลูกค้า',
}

type FormField = keyof typeof INITIAL_FORM

const CATEGORIES = [
  'อาหารและเครื่องดื่ม',
  'ค่าเดินทาง',
  'อุปกรณ์และซอฟต์แวร์',
  'ค่าสาธารณูปโภค',
  'รายรับฟรีแลนซ์',
  'เงินเดือน / โบนัส',
]

function formatFileSize(size: number) {
  return `${(size / (1024 * 1024)).toFixed(2)} MB`
}

function SlipArtwork() {
  return (
    <div className="receipt-mock" aria-label="ตัวอย่างสลิปโอนเงิน KBank ยอด 1,450 บาท">
      <div className="receipt-topline" />
      <div className="receipt-bank">
        <span className="receipt-bank-mark">K</span>
        <span>K PLUS</span>
      </div>
      <div className="receipt-status-icon"><Check size={18} strokeWidth={3} /></div>
      <p className="receipt-caption">ทำรายการสำเร็จ</p>
      <p className="receipt-amount">฿1,450.00</p>
      <p className="receipt-date">7 ธ.ค. 2569 · 14:32 น.</p>
      <div className="receipt-divider" />
      <dl className="receipt-details">
        <div><dt>จาก</dt><dd>สมชาย ใจดี</dd></div>
        <div><dt>บัญชีต้นทาง</dt><dd>xxx-x-x1234-x</dd></div>
        <div><dt>ไปยัง</dt><dd>บจก. สตาร์บัคส์ คอฟฟี่</dd></div>
        <div><dt>ช่องทาง</dt><dd>พร้อมเพย์</dd></div>
      </dl>
      <div className="receipt-divider receipt-divider-dotted" />
      <p className="receipt-reference">เลขที่รายการ<br /><strong>014341120321BOR09211</strong></p>
      <div className="receipt-code" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </div>
  )
}

function SlipReviewPage() {
  const [values, setValues] = useState(INITIAL_FORM)
  const [transactionType, setTransactionType] = useState<TransactionType>('expense')
  const [approved, setApproved] = useState(true)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const previewUrlRef = useRef<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
  }, [])

  const updateField = (field: FormField) => (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.currentTarget.value }))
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

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    acceptFile(event.currentTarget.files?.[0])
    event.currentTarget.value = ''
  }

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    acceptFile(event.dataTransfer.files[0])
  }

  const resetForm = () => {
    setValues(INITIAL_FORM)
    setTransactionType('expense')
    setApproved(true)
    setErrorMessage('')
    setSubmitted(false)
    setZoomed(false)
    setSelectedFile(null)
    setPreviewUrl(null)
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current)
    previewUrlRef.current = null
    if (fileInputRef.current) fileInputRef.current.value = ''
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
          <section aria-labelledby="preview-title" className="flex flex-col gap-4 lg:col-span-5">
            <article className="flex flex-col gap-4 rounded border border-[#d7c3b3] bg-white p-4">
              <header className="flex items-center justify-between gap-3 border-b border-[#d7c3b3] pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ImageIcon className="shrink-0 text-[#7b4400]" size={20} aria-hidden="true" />
                  <div className="min-w-0">
                    <h2 id="preview-title" className="font-semibold text-[#1b1c1a]">ภาพสลิปต้นฉบับ</h2>
                    <p className="truncate font-mono text-xs text-[#524438]" title={selectedFile?.name ?? 'kbank_slip_07122026.jpg'}>
                      {selectedFile ? `${selectedFile.name} • ${formatFileSize(selectedFile.size)}` : 'kbank_slip_07122026.jpg • 1.80 MB'}
                    </p>
                  </div>
                </div>
                <button
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#d7c3b3] bg-[#f4f4f0] text-[#1b1c1a] transition hover:bg-[#efeeea]"
                  type="button"
                  aria-label={zoomed ? 'ย่อภาพสลิป' : 'ขยายดูภาพสลิป'}
                  aria-pressed={zoomed}
                  onClick={() => setZoomed((current) => !current)}
                >
                  {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
                </button>
              </header>
              <div className={`receipt-frame ${zoomed ? 'receipt-frame-zoomed' : ''}`}>
                {previewUrl ? (
                  <img className="uploaded-slip" src={previewUrl} alt="ภาพสลิปที่เลือกเพื่อบันทึก" />
                ) : <SlipArtwork />}
              </div>
            </article>

            <label
              className="upload-zone"
              htmlFor="slip-file-input"
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                className="sr-only"
                id="slip-file-input"
                name="slipFile"
                type="file"
                accept=".jpg,.jpeg,.png,image/jpeg,image/png"
                onChange={handleFileChange}
              />
              <span className="upload-icon"><CloudUpload size={23} aria-hidden="true" /></span>
              <span className="font-semibold text-[#1b1c1a]">อัปโหลดสลิปใหม่ หรือเปลี่ยนไฟล์</span>
              <span className="text-center text-xs leading-5 text-[#524438] sm:text-sm">ลากไฟล์มาวางหรือคลิกเลือก · รองรับ JPG, PNG ขนาดไม่เกิน 10 MB</span>
            </label>
          </section>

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

              <form id="review-form" className="flex flex-col gap-5" onSubmit={handleSubmit}>
                <fieldset className="min-w-0 border-0 p-0">
                  <legend className="mb-2 text-sm font-semibold text-[#1b1c1a]">ประเภทรายการ</legend>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={`transaction-choice ${transactionType === 'expense' ? 'transaction-expense-active' : ''}`}>
                      <input
                        className="sr-only"
                        type="radio"
                        name="transactionType"
                        value="expense"
                        checked={transactionType === 'expense'}
                        onChange={() => { setTransactionType('expense'); setSubmitted(false) }}
                      />
                      <ArrowUpRight size={18} aria-hidden="true" />รายจ่าย (เงินออก)
                    </label>
                    <label className={`transaction-choice ${transactionType === 'income' ? 'transaction-income-active' : ''}`}>
                      <input
                        className="sr-only"
                        type="radio"
                        name="transactionType"
                        value="income"
                        checked={transactionType === 'income'}
                        onChange={() => { setTransactionType('income'); setSubmitted(false) }}
                      />
                      <ArrowDownLeft size={18} aria-hidden="true" />รายรับ (เงินเข้า)
                    </label>
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="form-field" htmlFor="field-amount">
                    <span>จำนวนเงิน (บาท)</span>
                    <span className="field-with-icon">
                      <span className="field-icon" aria-hidden="true">฿</span>
                      <input id="field-amount" name="amount" type="text" inputMode="decimal" pattern="[0-9]{1,3}(,[0-9]{3})*(\.[0-9]{1,2})?|[0-9]+(\.[0-9]{1,2})?" required value={values.amount} onChange={updateField('amount')} />
                    </span>
                  </label>
                  <label className="form-field" htmlFor="field-datetime">
                    <span>วันที่และเวลาที่โอน</span>
                    <input id="field-datetime" name="dateTime" type="text" required value={values.dateTime} onChange={updateField('dateTime')} />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="form-field" htmlFor="field-payee">
                    <span>ชื่อผู้รับ / ร้านค้า</span>
                    <input id="field-payee" name="payee" type="text" required value={values.payee} onChange={updateField('payee')} />
                  </label>
                  <label className="form-field" htmlFor="field-category">
                    <span>หมวดหมู่</span>
                    <select id="field-category" name="category" value={values.category} onChange={updateField('category')}>
                      {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="form-field" htmlFor="field-bank">
                    <span>ธนาคาร / ช่องทาง</span>
                    <input id="field-bank" name="bank" type="text" value={values.bank} onChange={updateField('bank')} />
                  </label>
                  <label className="form-field" htmlFor="field-reference">
                    <span>เลขที่อ้างอิงสลิป</span>
                    <input id="field-reference" name="reference" type="text" className="font-mono text-sm" value={values.reference} onChange={updateField('reference')} />
                  </label>
                </div>

                <label className="form-field" htmlFor="field-note">
                  <span>บันทึกช่วยจำ (ถ้ามี)</span>
                  <input id="field-note" name="note" type="text" placeholder="เพิ่มรายละเอียดเพิ่มเติม เช่น ชื่อโปรเจกต์ หรือเลขใบเสร็จ" value={values.note} onChange={updateField('note')} />
                </label>

                <label className="approval-row">
                  <input type="checkbox" name="approved" checked={approved} onChange={(event) => { setApproved(event.currentTarget.checked); setErrorMessage(''); setSubmitted(false) }} />
                  <span>ยืนยันว่าข้อมูลยอดเงิน ประเภท และวันที่ตรงกับภาพสลิปต้นฉบับ และพร้อมบันทึกรายการเข้าสู่ระบบบัญชี</span>
                </label>

                <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-[#d7c3b3] pt-4">
                  <button className="secondary-action" type="button" onClick={resetForm}>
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
        </div>
      </main>
    </div>
  )
}

export default SlipReviewPage