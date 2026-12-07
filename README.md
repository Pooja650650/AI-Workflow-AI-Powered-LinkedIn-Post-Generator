# Postly — Social post creator

A responsive React + Vite frontend that accepts a URL and sends it to the configured n8n webhook. The app reports success only when the webhook responds with a LinkedIn share URN. It does not publish content itself or simulate a successful response.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Access to the n8n webhook from the browser (including CORS permission for the frontend origin)

## Installation

1. Install dependencies:

   ```sh
   npm install
   ```

2. Optional: copy `.env.example` to `.env.local` and set the webhook URL. If omitted, the app uses the supplied n8n **test** webhook URL.

   ```dotenv
   VITE_N8N_WEBHOOK_URL=https://your-n8n-host/webhook-test/your-test-id
   ```

   Vite exposes `VITE_` variables in the browser bundle. Do not put credentials, private tokens, or other secrets in this variable. Restart the dev server after changing environment values.

## Development

```sh
npm run dev
```

Open the local URL printed by Vite. Submit a complete `http://` or `https://` URL. The app sends this request body:

```json
{
  "text": "USER_ENTERED_URL"
}
```

A successful response must be JSON containing a share URN, for example:

```json
{
  "urn": "urn:li:share:73866755337"
}
```

The loading state remains visible for at least two seconds. Network failures, HTTP errors, malformed JSON, and missing or invalid URNs result in a user-friendly error; failed submissions keep the entered URL.

## n8n webhook configuration and CORS

The supplied URL uses n8n's `webhook-test` route. In n8n, test webhooks generally need the workflow to be listening in test mode. Browsers enforce CORS, so configure the workflow/hosting layer to allow requests from the deployed frontend origin and handle the browser's `OPTIONS` preflight request for JSON POSTs. Do not use wildcard origins with credentials. The frontend intentionally does not proxy through a backend.

## Test and production webhook distinction

- **Test:** `webhook-test` is for workflow testing and may only be available while the workflow is listening in n8n.
- **Production:** activate the workflow and set `VITE_N8N_WEBHOOK_URL` to its production `webhook` URL before building/deploying. This is a build-time frontend setting; rebuild after changing it.

The production webhook URL is not included in this repository because it must be obtained from the deployed n8n workflow. Verify the configured endpoint and CORS policy in the target environment.

## Production build

```sh
npm run build
npm run preview
```

The optimized static files are written to `dist/`. Deploy that directory to a static host configured to serve the app's `index.html` for the root route.
