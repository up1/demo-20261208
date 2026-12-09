import type { Locator, Page } from '@playwright/test'

export class UploadSlipPage {
  readonly page: Page
  readonly fileInput: Locator
  readonly amount: Locator
  readonly payee: Locator
  readonly category: Locator
  readonly bank: Locator
  readonly note: Locator
  readonly approveCheckbox: Locator
  readonly submitButton: Locator

  constructor(page: Page) {
    this.page = page
    this.fileInput = page.locator('#slip-file-input')
    this.amount = page.locator('#field-amount')
    this.payee = page.locator('#field-payee')
    this.category = page.locator('#field-category')
    this.bank = page.locator('#field-bank')
    this.note = page.locator('#field-note')
    this.approveCheckbox = page.locator('#approve-checkbox')
    this.submitButton = page.getByRole('button', { name: 'อนุมัติและบันทึกรายการ' })
  }

  async goto() {
    await this.page.goto('/')
  }

  async upload(filePath: string) {
    await this.fileInput.setInputFiles(filePath)
  }

  async waitForExtraction() {
    await this.page.getByText('อ่านข้อมูลสำเร็จ').waitFor()
  }

  async approve() {
    await this.approveCheckbox.check()
    await this.submitButton.click()
  }

  async openDashboard() {
    await this.page.getByRole('link', { name: 'ดูผลลัพธ์ในแดชบอร์ด' }).click()
  }
}
