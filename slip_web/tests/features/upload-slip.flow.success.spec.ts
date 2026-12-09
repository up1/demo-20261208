import { test, expect } from '@playwright/test'
import path from 'node:path'
import { UploadSlipPage } from '../pages/upload-slip.page'

const slipFile = path.resolve(process.cwd(), '../input/slip02.jpeg')

test.describe('Feature 01 - Upload and approve slip', () => {
  test('uploads valid slip and shows approved data in the dashboard', {
    tag: ['@feature01', '@slip'],
  }, async ({ page }) => {
    await page.addInitScript(() => localStorage.clear())

    const uploadPage = new UploadSlipPage(page)
    await uploadPage.goto()
    await uploadPage.upload(slipFile)
    await uploadPage.waitForExtraction()

    await expect(uploadPage.amount).toHaveValue('115.00')
    await expect(uploadPage.payee).toHaveValue('OTT')
    await expect(uploadPage.category).toHaveValue('อาหารและเครื่องดื่ม')
    await expect(uploadPage.bank).toHaveValue('KBank → PromptPay')
    await expect(uploadPage.note).toHaveValue('ซื้อกาแฟ')

    await uploadPage.approve()
    await expect(page.getByText('อนุมัติและบันทึกรายการเรียบร้อยแล้ว')).toBeVisible()

    await uploadPage.openDashboard()
    await expect(page.getByRole('heading', { name: 'แดชบอร์ดสรุปยอด' })).toBeVisible()
    await expect(page.getByRole('region', { name: 'รายการที่อนุมัติ' })).toContainText('OTT')
    await expect(page.getByRole('region', { name: 'รายการที่อนุมัติ' })).toContainText('฿115.00')
  })
})
