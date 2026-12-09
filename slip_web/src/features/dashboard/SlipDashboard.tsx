import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, CircleAlert, ReceiptText, ScanLine, Wallet } from 'lucide-react'
import SlipHeader from '../../components/SlipHeader'
import { readRecords } from './slipRecords'
import { toMinorUnits } from '../slip-review/slipReviewValidation'

const money = (minor: number) => new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(minor / 100)

export default function SlipDashboard() {
  const [{ records, error }] = useState(() => {
    try { return { records: readRecords(), error: '' } }
    catch { return { records: [], error: 'ไม่สามารถอ่านรายการที่บันทึกในเบราว์เซอร์ได้ กรุณาตรวจสอบพื้นที่จัดเก็บ' } }
  })
  const income = records.filter((record) => record.transactionType === 'income').reduce((total, record) => total + toMinorUnits(record.amount), 0)
  const expense = records.filter((record) => record.transactionType === 'expense').reduce((total, record) => total + toMinorUnits(record.amount), 0)
  const summaries = [
    { label: 'รายรับทั้งหมด', value: income, icon: ArrowDownLeft, color: 'text-[#1d6350]' },
    { label: 'รายจ่ายทั้งหมด', value: expense, icon: ArrowUpRight, color: 'text-[#ba1a1a]' },
    { label: 'ยอดคงเหลือ', value: income - expense, icon: Wallet, color: 'text-[#005878]' },
  ]
  return (
    <div className="slip-page min-h-screen">
      <SlipHeader dashboard />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d7c3b3] pb-5">
          <div>
            <h1 className="text-[28px] font-semibold leading-9" tabIndex={-1}>แดชบอร์ดสรุปยอด</h1>
            <p className="mt-1 text-sm text-[#524438]">รายการที่อนุมัติแล้วทั้งหมด · {records.length} รายการ</p>
          </div>
          <a className="primary-action no-underline" href="#review"><ScanLine size={18} aria-hidden="true" />อัปโหลดสลิป</a>
        </div>
        {error && <div role="alert" className="flex items-center gap-3 rounded border border-[#ba1a1a] bg-[#ffdad6] p-4 text-[#93000a]"><CircleAlert className="shrink-0" size={20} aria-hidden="true" />{error}</div>}
        <dl className="grid grid-cols-1 divide-y divide-[#d7c3b3] border-b border-[#d7c3b3] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {summaries.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="min-w-0 px-4 py-5 first:pl-0">
              <dt className="flex items-center gap-2 text-sm text-[#524438]"><Icon size={18} className={color} aria-hidden="true" />{label}</dt>
              <dd className={`mt-2 break-all font-mono text-2xl font-semibold ${color}`}>{money(value)}</dd>
            </div>
          ))}
        </dl>
        <section aria-labelledby="transactions-title">
          <h2 id="transactions-title" className="mb-4 text-lg font-semibold">รายการทั้งหมด</h2>
          {!records.length ? (
            <div className="flex min-h-52 flex-col items-center justify-center gap-3 border-y border-[#d7c3b3] text-[#524438]">
              <ReceiptText size={32} aria-hidden="true" /><p>{error ? 'ไม่สามารถแสดงรายการได้' : 'ยังไม่มีรายการที่อนุมัติ'}</p>
              <a href="#review" className="text-sm font-semibold text-[#7b4400] underline">อัปโหลดสลิป</a>
            </div>
          ) : (
            <div className="overflow-x-auto border-y border-[#d7c3b3]" role="region" aria-label="รายการที่อนุมัติ" tabIndex={0}>
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <caption className="sr-only">รายการรายรับรายจ่ายที่อนุมัติแล้ว</caption>
                <thead className="bg-[#efeeea] text-[#524438]"><tr>{['วันที่และเวลา', 'ผู้รับ / ร้านค้า', 'หมวดหมู่', 'ประเภท', 'จำนวนเงิน'].map((label) => <th key={label} scope="col" className="px-3 py-3 font-semibold last:text-right">{label}</th>)}</tr></thead>
                <tbody className="divide-y divide-[#d7c3b3]">
                  {[...records].reverse().map((record) => (
                    <tr key={record.id} className="bg-white align-top">
                      <td className="whitespace-nowrap px-3 py-4 font-mono text-xs">{record.dateTime}</td>
                      <th scope="row" className="max-w-[320px] break-words px-3 py-4 font-medium">
                        {record.payee}<span className="mt-1 block break-all text-xs font-normal text-[#524438]">{record.bank} · {record.reference}</span>
                        {record.note && <span className="mt-1 block text-xs font-normal text-[#524438]">{record.note}</span>}
                      </th>
                      <td className="px-3 py-4">{record.category}</td>
                      <td className="px-3 py-4"><span className={`inline-flex items-center gap-1 whitespace-nowrap ${record.transactionType === 'income' ? 'text-[#1d6350]' : 'text-[#ba1a1a]'}`}>{record.transactionType === 'income' ? <ArrowDownLeft size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}{record.transactionType === 'income' ? 'รายรับ' : 'รายจ่าย'}</span></td>
                      <td className="whitespace-nowrap px-3 py-4 text-right font-mono">{money(toMinorUnits(record.amount))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}