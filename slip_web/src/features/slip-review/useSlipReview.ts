import { useEffect, useRef, useState, type FormEvent } from 'react'
import { saveRecord } from '../dashboard/slipRecords'
import { apiError, uploadSlip } from './slipReviewApi'
import { type FormField, type FormValues, type TransactionType } from './slipReviewModel'
import { validateFile, validateValues, type FieldErrors } from './slipReviewValidation'

const EMPTY_VALUES: FormValues = { amount: '', dateTime: '', payee: '', category: '', bank: '', reference: '', note: '' }

export function useSlipReview() {
  const [values, setValues] = useState(EMPTY_VALUES)
  const [extracted, setExtracted] = useState<FormValues | null>(null)
  const [transactionType, setType] = useState<TransactionType>('expense')
  const [approved, setApproved] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const active = useRef<AbortController | null>(null)
  const objectUrl = useRef<string | null>(null)
  const recordId = useRef('')
  const saved = useRef(false)

  useEffect(() => () => {
    active.current?.abort()
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
  }, [])

  const acceptFile = async (file?: File) => {
    if (!file) return
    active.current?.abort()
    const controller = new AbortController()
    active.current = controller
    saved.current = false
    setApproved(false)
    setSubmitted(false)
    setExtracted(null)
    setValues(EMPTY_VALUES)
    setErrors({})
    setZoomed(false)
    setLoading(false)
    setType('expense')
    setSelectedFile(null)
    setPreviewUrl(null)
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    objectUrl.current = null
    const error = validateFile(file)
    setErrorMessage(error)
    if (error) return
    const url = URL.createObjectURL(file)
    objectUrl.current = url
    setPreviewUrl(url)
    setSelectedFile(file)
    recordId.current = crypto.randomUUID()
    setLoading(true)
    try {
      const image = new Image()
      image.src = url
      await image.decode().catch(() => { throw new Error('Invalid file format or size') })
      if (controller.signal.aborted) return
      const scenario = new URLSearchParams(location.search).get('mockError') || undefined
      const data = await uploadSlip(file, controller.signal, scenario)
      if (controller.signal.aborted) return
      if (Object.keys(validateValues(data)).length) throw new Error('ข้อมูลจากสลิปไม่ถูกต้อง กรุณาลองอีกครั้ง')
      setExtracted(data)
      setValues(data)
    } catch (failure) {
      if (!controller.signal.aborted) setErrorMessage(apiError(failure))
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  const invalidateApproval = () => {
    saved.current = false
    setApproved(false)
    setSubmitted(false)
    setErrorMessage('')
  }

  const updateField = (field: FormField, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (!validateValues(next)[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    invalidateApproval()
  }

  const resetForm = () => {
    if (!extracted) return
    setValues({ ...extracted })
    setType('expense')
    setErrors({})
    invalidateApproval()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (saved.current || loading) return
    if (!selectedFile || !extracted) {
      setErrorMessage('กรุณาอัปโหลดไฟล์สลิปและอ่านข้อมูลให้สำเร็จก่อนบันทึก')
      document.getElementById('slip-file-input')?.focus()
      return
    }
    const nextErrors = validateValues(values)
    setErrors(nextErrors)
    const first = Object.keys(nextErrors)[0]
    if (first) {
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    if (!approved) {
      setErrorMessage('กรุณาติ๊กยืนยันความถูกต้องของข้อมูลก่อนบันทึกรายการ')
      document.getElementById('approve-checkbox')?.focus()
      return
    }
    try {
      saveRecord({ ...values, transactionType, id: recordId.current, createdAt: new Date().toISOString() })
      saved.current = true
      setSubmitted(true)
      setErrorMessage('')
    } catch {
      setErrorMessage('ไม่สามารถบันทึกในเบราว์เซอร์ได้ กรุณาตรวจสอบพื้นที่จัดเก็บแล้วลองอีกครั้ง')
    }
  }

  return {
    values, transactionType, approved, selectedFile, previewUrl, zoomed, loading, submitted, errorMessage, errors,
    ready: !!extracted, acceptFile, updateField, resetForm, handleSubmit,
    onToggleZoom: () => setZoomed((current) => !current),
    onTransactionTypeChange: (type: TransactionType) => { setType(type); invalidateApproval() },
    onApprovalChange: (checked: boolean) => { setApproved(checked); setErrorMessage('') },
    onBlur: (field: FormField) => setErrors((current) => ({ ...current, [field]: validateValues(values)[field] })),
  }
}