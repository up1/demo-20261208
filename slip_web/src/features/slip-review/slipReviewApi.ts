import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
import { DEFAULT_FORM_VALUES, type FormValues } from './slipReviewModel'
import { validateFile } from './slipReviewValidation'

export const api = axios.create({ timeout: 15000 })

if (import.meta.env.VITE_MOCK_API !== 'false') {
  const mock = new MockAdapter(api, { delayResponse: import.meta.env.MODE === 'test' ? 0 : 650 })
  mock.onPost('/api/upload-slip').reply((config) => {
    const file = config.data instanceof FormData ? config.data.get('upload file') : null
    const scenario = Number(config.headers?.['X-Mock-Status'])
    if (!(file instanceof File) || validateFile(file) || scenario === 400) {
      return [400, { error: 'Invalid file format or size' }]
    }
    if (scenario === 500) return [500, { error: 'Server error, please try again later' }]
    if (file.name === 'slip02.jpeg') {
      return [200, {
        amount: '115.00',
        dateTime: '07/12/2026 14:32 น.',
        payee: 'OTT',
        category: 'อาหารและเครื่องดื่ม',
        bank: 'KBank → PromptPay',
        reference: '014341120321BOR09211',
        note: 'ซื้อกาแฟ',
      }]
    }
    return [200, { ...DEFAULT_FORM_VALUES }]
  })
}

export async function uploadSlip(file: File, signal?: AbortSignal, scenario?: string): Promise<FormValues> {
  const body = new FormData()
  body.append('upload file', file)
  const { data } = await api.post<FormValues>('/api/upload-slip', body, {
    signal,
    headers: import.meta.env.VITE_MOCK_API !== 'false' && scenario ? { 'X-Mock-Status': scenario } : undefined,
  })
  return data
}

export function apiError(error: unknown): string {
  if (axios.isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error || 'Server error, please try again later'
  }
  return error instanceof Error ? error.message : 'Server error, please try again later'
}