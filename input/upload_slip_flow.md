# Feature :: Upload slip

Input: bank slip image file

## User Flow
1. Upload slip file (jpg, png, <=20mb)
2. Read data from slip and show in web ( preview)
   - Send slip file to api for data extraction and receive extracted data (POST /api/upload-slip)
3. User review/edit and approve
4. User submmit data to system 
5. show result in dashboard

## Input validation table format

| Field | Type | Required | Error Message |
|-------|------|----------|------------|
| upload file | file | Yes | Must be a valid image file (jpg, png) and <=20mb |
| amount | string | Yes | Must be a valid currency format |
| dateTime | string | Yes | Must be a valid date and time |
| payee | string | Yes | Cannot be empty |
| category | string | Yes | Must be a valid category |
| bank | string | Yes | Cannot be empty |
| reference | string | Yes | Cannot be empty |
| note | string | No | Optional |

## API Specification

### POST /api/upload-slip

#### Request
- Content-Type: multipart/form-data
- Body:
  - upload file: bank slip image file (jpg, png, <=20mb)

#### Response
- Status: 200 OK
```
{
  "amount": "1,450.00",
  "dateTime": "07/12/2026 14:32 น.",
  "payee": "บจก. สตาร์บัคส์ คอฟฟี่ (ประเทศไทย)",
  "category": "อาหารและเครื่องดื่ม",
  "bank": "KBank → PromptPay",
  "reference": "014341120321BOR09211",
  "note": "นัดประชุมงานออกแบบระบบกับลูกค้า"
}
```

- Status: 400 Bad Request
```
{
  "error": "Invalid file format or size"
}
```

- Status: 500 Internal Server Error
```
{
  "error": "Server error, please try again later"
}
```

## UI test cases

### Test Case 1: Upload valid slip
* test tags = feature01, slip

1. Open the application at http://localhost:5173/
2. Upload slip @input/slip02.jpeg
3. Verify that extracted fields are displayed correctly

| Field | Expected Value |
|-------|----------------|
| amount | 115.00 |
| payee | OTT |
| category | อาหารและเครื่องดื่ม |
| bank | KBank → PromptPay |
| note | ซื้อกาแฟ |

4. Review and confirm the extracted fields
5. Approve the slip and verify that the data is shown in the dashboard
