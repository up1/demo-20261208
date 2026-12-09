export type TransactionType = 'expense' | 'income'

export interface FormValues {
  amount: string
  dateTime: string
  payee: string
  category: string
  bank: string
  reference: string
  note: string
}

export type FormField = keyof FormValues

export const DEFAULT_FORM_VALUES: FormValues = {
  amount: '1,450.00',
  dateTime: '07/12/2026 14:32 น.',
  payee: 'บจก. สตาร์บัคส์ คอฟฟี่ (ประเทศไทย)',
  category: 'อาหารและเครื่องดื่ม',
  bank: 'KBank → PromptPay',
  reference: '014341120321BOR09211',
  note: 'นัดประชุมงานออกแบบระบบกับลูกค้า',
}