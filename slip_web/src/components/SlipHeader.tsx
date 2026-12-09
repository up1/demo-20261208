import { BarChart3, List, ReceiptText, ScanLine } from 'lucide-react'

interface SlipHeaderProps { dashboard?: boolean }

export default function SlipHeader({ dashboard = false }: SlipHeaderProps) {
  const link = 'inline-flex min-h-10 items-center gap-2 rounded px-3 text-sm font-semibold text-[#524438] no-underline hover:bg-[#f4f4f0]'
  return (
    <header className="sticky top-0 z-30 border-b border-[#d7c3b3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <a className="flex shrink-0 items-center gap-2 text-[#1b1c1a] no-underline" href="#review">
            <span className="flex h-8 w-8 items-center justify-center rounded bg-[#7b4400] text-white"><ReceiptText size={19} aria-hidden="true" /></span>
            <span className="text-base font-semibold">SlipLedger</span>
          </a>
          <nav aria-label="เมนูหลัก" className="hidden items-center gap-1 md:flex">
            <a className={`${link} ${!dashboard ? 'bg-[#f4dfce]' : ''}`} href="#review" aria-current={!dashboard ? 'page' : undefined}><ScanLine size={17} aria-hidden="true" />อัปโหลดและตรวจสลิป</a>
            <a className={`${link} ${dashboard ? 'bg-[#f4dfce]' : ''}`} href="#dashboard" aria-current={dashboard ? 'page' : undefined}><BarChart3 size={17} aria-hidden="true" />แดชบอร์ดสรุปยอด</a>
          </nav>
        </div>
        <a className={`${link} border border-[#d7c3b3]`} href={dashboard ? '#review' : '#dashboard'}>
          {dashboard ? <ScanLine size={17} aria-hidden="true" /> : <List size={17} aria-hidden="true" />}
          <span className="sr-only min-[380px]:not-sr-only">{dashboard ? 'อัปโหลดสลิป' : 'ดูรายการทั้งหมด'}</span>
        </a>
      </div>
    </header>
  )
}