# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # SlipLedger

  Thai slip upload, review, approval, and dashboard demo built with React 19,
  TypeScript, Tailwind CSS 4.3.5, React hooks, Axios, and Lucide icons.

  ## Run

  From this directory:

  ```sh
  npm install
  npm run dev -- --host 127.0.0.1
  ```

  Open the URL Vite prints. Upload a real JPG or PNG up to 10 MiB. The initial
  receipt artwork is a placeholder, not an uploaded file, and cannot be submitted.

  ## Mock API

  Axios sends a FormData request to `POST /api/upload-slip`. The multipart field
  is named `upload file`, matching the supplied specification literally. The browser
  sets the multipart boundary; no manual Content-Type header is required.

  An Axios mock adapter is enabled by default, including in the demo build. It
  returns the exact sample extraction after approximately 650 ms for every valid
  image. This is **not real OCR**, and no image is sent to an external service in
  mock mode. File types, size, and image decoding are checked before extraction.
  Empty MIME types may fall back to a JPG/PNG extension, but the image must decode.

  Deterministic error scenarios:

  - `/?mockError=400`: `Invalid file format or size`.
  - `/?mockError=500`: `Server error, please try again later`.
  - `/`: normal success response.

  After a failure, upload another image or use the retry button. To test recovery
  without resetting the page, remove the query string with browser history's
  `replaceState`, then retry. There are no random failures.

  For a real extraction backend, set `VITE_MOCK_API=false` and restart Vite (or
  rebuild). Provide the same-origin endpoint through your deployment/reverse proxy.
  The multipart field name may need agreement with the backend. No backend server
  or OCR implementation is included here.

  ## Review and Save

  - Extraction runs after upload, before review; replacing a file cancels stale work.
  - All specified fields are validated, including actual calendar dates in
    `DD/MM/YYYY HH:mm` format (optional ` น.` suffix), currency grouping/precision,
    nonblank required text, and the supported category list. Note is optional.
  - Approval starts unchecked and is cleared by edits or a replacement upload.
  - Reset restores the latest extraction and retains the selected image.
  - Save records the **edited** values. Saving the same uploaded slip again updates
    its record instead of creating duplicates.
  - Dashboard and list navigation display saved entries and income/expense/balance
    totals, calculated in integer minor units.

  There is no save API in the specification. Approved records are stored **only
  in this browser's localStorage**, under `slipledger.records.v1`; uploaded images
  are never persisted. Records survive refresh but are not synced, encrypted, or
  shared across devices. Do not use real sensitive financial information in this
  demo. Storage failures are reported rather than displaying false success.

  ## Verify

  ```sh
  npm test
  npm run lint
  npm run build
  ```

  The unit suite covers multipart API requests, mock 200/400/500 responses,
  cancellation, currency and date boundaries, required fields, file limits,
  edited-record persistence, duplicate prevention, and storage failures.

  Browser checks should cover file selection/drop, loading, review/edit, reset,
  approval, dashboard navigation/refresh, retry, keyboard focus, and desktop/mobile
  layouts. The supplied HTML's remote sample image may be unavailable; uploaded
  images do not depend on it.

  ## Structure

  - `src/features/slip-review/`: API/mock, validation, extraction hook, preview,
    editable fields, and page composition.
  - `src/features/dashboard/`: local records boundary and summary/list view.
  - `src/components/SlipHeader.tsx`: shared navigation.
