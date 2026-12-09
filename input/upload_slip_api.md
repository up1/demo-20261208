## API :: Upload slip API

## Business flow
1. Client uploads a bank slip image file (jpg, png, <=20mb) to API
2. Validate inputs
   2.1 Check if the uploaded file is a valid image (jpg, png) and <=20mb
   2.2 Return 400 Bad Request if validation fails
3. API extracts data with OpenAI's API from the uploaded slip
   3.1 Call OpenAI API (https://developers.openai.com/api/docs/guides/images-vision?api-mode=responses#analyze-images)
   3.2 Extract data in json format from the OpenAI API response
       - amount
       - date_time
       - payee
       - bank
       - reference_id
4. Send the extracted data back to the client in JSON format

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

# Input validation in table format
| Field | Validation |
|-------|------------|
| upload file | Must be a valid image (jpg, png) and <=20mb |