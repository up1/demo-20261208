import { useRef, type ChangeEvent, type DragEvent } from 'react'
import {
  Check,
  CloudUpload,
  Image as ImageIcon,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'

interface SlipPreviewPanelProps {
  selectedFile: File | null
  previewUrl: string | null
  zoomed: boolean
  onToggleZoom: () => void
  onFileSelect: (file?: File) => void
}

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

function SlipPreviewPanel({
  selectedFile,
  previewUrl,
  zoomed,
  onToggleZoom,
  onFileSelect,
}: SlipPreviewPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    onFileSelect(event.currentTarget.files?.[0])
    event.currentTarget.value = ''
  }

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    onFileSelect(event.dataTransfer.files[0])
  }

  return (
    <section aria-labelledby="preview-title" className="flex flex-col gap-4 lg:col-span-5">
      <article className="flex flex-col gap-4 rounded border border-[#d7c3b3] bg-white p-4">
        <header className="flex items-center justify-between gap-3 border-b border-[#d7c3b3] pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ImageIcon className="shrink-0 text-[#7b4400]" size={20} aria-hidden="true" />
            <div className="min-w-0">
              <h2 id="preview-title" className="font-semibold text-[#1b1c1a]">ภาพสลิปต้นฉบับ</h2>
              <p className="truncate font-mono text-xs text-[#524438]" title={selectedFile?.name ?? 'ภาพตัวอย่าง'}>
                {selectedFile ? `${selectedFile.name} • ${formatFileSize(selectedFile.size)}` : 'ภาพตัวอย่าง · ยังไม่ได้เลือกไฟล์'}
              </p>
            </div>
          </div>
          <button
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-[#d7c3b3] bg-[#f4f4f0] text-[#1b1c1a] transition hover:bg-[#efeeea]"
            type="button"
            aria-label={zoomed ? 'ย่อภาพสลิป' : 'ขยายดูภาพสลิป'}
            title={zoomed ? 'ย่อภาพสลิป' : 'ขยายดูภาพสลิป'}
            aria-pressed={zoomed}
            onClick={onToggleZoom}
          >
            {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
          </button>
        </header>
        <div className={`receipt-frame ${zoomed ? 'receipt-frame-zoomed' : ''}`}>
          {previewUrl ? <img className="uploaded-slip" src={previewUrl} alt="ภาพสลิปที่เลือกเพื่อบันทึก" /> : <SlipArtwork />}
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
  )
}

export default SlipPreviewPanel