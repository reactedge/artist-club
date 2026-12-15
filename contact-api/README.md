# Contact API

The Contact API validates enquiries from the Contact us and Teach with us forms, verifies Cloudflare Turnstile, and submits accepted enquiries to Brevo.

## Run

Requires Node.js 22.13 or later.

```bash
cp .env.sample .env
npm ci
npm start
```

The API reads `contact-api/.env` regardless of the launch directory. Values
already set in the process environment take precedence.

| Setting | Purpose |
| --- | --- |
| `PORT` | HTTP port, default `8001` |
| `FRONTEND_URL` | Comma-separated browser origins for CORS, including scheme and any port |
| `CONTACT_ALLOWED_ORIGINS` | Comma-separated widget hostnames, default `cafefrenchclub.co.uk` |
| `CLOUDFLARE_TURNSTILE_SECRET` | Required secret for the widget's site key |
| `BREVO_API_KEY` | Required Brevo transactional email API key |
| `BREVO_ENDPOINT` | Optional transactional email endpoint, default `https://api.brevo.com/v3/smtp/email`. The legacy `BREVO_ENDOINT` setting is also accepted. |
| `CONTACT_SENDER_EMAIL` | Required sender address authorised in Brevo |
| `ADMIN_EMAIL` | Required default recipient address |
| `CONTACT_CATEGORY_RECIPIENTS` | Optional JSON map from category to recipient address |
| `CONTACT_SUBMISSIONS_DB` | SQLite path shared by Contact API processes on the same host. Defaults to `contact-submissions.sqlite` in the service directory. |
| `OTEL_HOST` | OTLP HTTP collector base URL, default `http://localhost:4318`. The API exports to `/v1/traces`. |
| `OTEL_SERVICE_NAME` | Trace service name, default `reactedge-contact` |

## Status

The [status router](src/routes/status-router.ts) serves `GET /status` under the configured service prefix. It returns HTTP 200 with `{"status":"ok"}` when the service is running. The response is a liveness check. `HTTP-03` verifies the route.

## Submissions

Send `POST /send/message` with `Content-Type: application/json`. Uncompressed JSON bodies are limited to 32 KiB. The body contains `fields` with string values, a string `category`, the widget's `origin` hostname, and a fresh `turnstileToken`. The required fields are `name`, `email`, and `message`. The API validates the email, removes markup from the name and message, and limits the cleaned message to 2,000 UTF-8 bytes. The category can be empty or one used by the site widgets.

The API verifies the token server-side and checks the verified hostname against the submitted hostname and the configured allowlist. It sends with Brevo template `1`, the configured sender and recipient, and the validated email as Reply-To. HTTP 200 with `{"status":"ok"}` means Brevo accepted the email. [Cloudflare token validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) · [Brevo transactional email API](https://developers.brevo.com/reference/send-transac-email)

| HTTP status | Meaning |
| --- | --- |
| 400 | Malformed JSON, invalid form values, or missing or invalid token |
| 403 | Origin or Turnstile verification rejected |
| 409 | Duplicate email attempt |
| 413 | Request exceeds the JSON size limit |
| 415 | Unsupported content type or encoding |
| 500 | Unexpected internal failure |
| 502 | Turnstile unavailable, Brevo rejection, or unconfirmed Brevo submission |
| 504 | Brevo submission timed out and its outcome is unknown |

After Turnstile succeeds, the API atomically records hashes of the token and validated enquiry before contacting Brevo. A repeat of either within 15 minutes cannot make another email attempt, even if the original timed out or the API restarted. Processes using the same SQLite file share this protection. A duplicate request whose token fails Turnstile validation receives the verification error. Each independent enquiry can proceed concurrently. The [Brevo SDK](https://developers.brevo.com/guides/node-js) uses a 10-second timeout and makes one request per claimed attempt with retries disabled.

### Submit an enquiry with curl and verify its trace

Start the API with `OTEL_HOST` pointing to your OTLP HTTP collector. Copy a fresh, unused token from the configured Turnstile widget's success callback before the form submits it. Replace `PASTE_FRESH_TOKEN_HERE` and set `origin` to the hostname where the widget issued the token. Use a test recipient in the API configuration because this request sends an email through Brevo.

```bash
curl --include \
  --header 'Content-Type: application/json' \
  --data-binary @- 'http://localhost:8001/api/send/message' <<'JSON'
{
  "fields": {
    "name": "Jane Example",
    "email": "jane@example.com",
    "message": "Test enquiry to verify the Contact API trace."
  },
  "category": "general",
  "origin": "cafefrenchclub.co.uk",
  "turnstileToken": "1.jNXnCnQqNK6yUoTopK4hgElIgXHHzce4ejO4Geki-XJKVcnwndC6B566HjGla_L7NQgGYVVcufTh-y4rDkukQgG19Fn0Qd0Kj8BzvnVuQ9W-yPb7wdgX6u3u9ZrCuRk8LCE2mKXw6LBxa8AayOQ5RGhUg7Sq6shIk-0RDQcMVIWsBEGokgnHjU-kBhxD93kefUNyYGCWBpxkBCl4dLlsFtGZWQ3wYZ1uaiAj01UOIqV5sT_TQeXVnA5TmI_msA0VeEh7aFeooFr39kV611YJ8Hm_1Ta299hcHC4XlkmkY5FLAAr2VkGAaiZXMBBruXGSqkjBYWv3MGOIn4yzlQcbQ45SJcUtNS3vVFca_0MkB9pGBz8WcGzAXctulr4IZ0nwgr0fBTu1XGs3oirZ7i-UaGNMgPQSU_aazFwEKNgke_xLdyFZnm4et9d72XAxUNu3t2GIMMlcvwAjc3giMphGZZBKqi6K-zhw4X5V7GWIlRA7rMeMZcw2x-xhD49fcZVwt8LNP6jlDMvRTspCz1GX9XuLoYxGN5q35Mr1tn6eCebs3Q7hLiNugK1P9Y5eFR7N8_GgAxpgp8GgP4Agvb163mC_uksvapRlNFjq7tGRYlPBWdrdS31QXpd3NvQhgr8PNu2c_VY6812gKNGjT_qJQalBTB71Wysc0GHCUut5LQSOXymi_gWDjZeB2dDAdmbMApF47ACE3ir-9-NBULOc7w.jAv9z8dg9V56A_V49zP5pw.772485d1252521ab8f9d468baf00f8918af8645aa04593e10c69c8fb98b23c97"
}
JSON
```

Expect HTTP 200 with `{"status":"ok"}`. In your trace viewer, open the latest
`POST /send/message` span for the service named by `OTEL_SERVICE_NAME`
(`reactedge-contact` by default). Confirm that `http.response.status_code`
is `200` and the events appear in this order.

1. `contact.api.received`
2. `contact.validation.succeeded`
3. `contact.turnstile.requested`
4. `contact.turnstile.succeeded`
5. `contact.email.requested`
6. `contact.email.accepted`
7. `contact.api.succeeded`

For another successful run within 15 minutes, use a fresh token and change the message.

## Functional requirements

| ID | Requirement | Implementation responsibility | Tests |
| --- | --- | --- | --- |
| FR-01 | Accept contact submissions | [Contact router](src/routes/contactRouter.ts) registers `POST /send/message`. [ContactHandler](src/controller/contact-handler.ts) passes the body to the submission flow. | `HTTP-01`, `HTTP-02` |
| FR-02 | Validate mandatory fields and formats | [ContactPayload](src/model/contact/payload.ts) validates the body shape, origin, category, name, email, message, and token format and size. | `SUB-01`, `SUB-02`, `SUB-03`, `HTTP-01` |
| FR-03 | Reject malformed or oversized payloads | [JSON middleware](src/access/jsonParser.ts) enforces the content type, encoding, and 32 KiB limit. The [error handler](src/error-handler.ts) translates parser errors into HTTP responses. | `HTTP-01` |
| FR-04 | Verify Turnstile server-side | [TurnstileVerifier](src/model/contact/turnstile.ts) calls Siteverify with the server secret, then checks the result and verified hostname. | `SUB-06`, `SUB-07`, `SUB-08`, `HTTP-01` |
| FR-05 | Prevent email when validation or verification fails | The [submission flow](src/model/contact/contact-submission.ts) completes validation and verification before claiming an email attempt and calling the sender. | `SUB-01`, `SUB-02`, `SUB-06`, `HTTP-01` |
| FR-06 | Use configured sender and recipients | [Configuration](src/config.ts) supplies the addresses. The [Brevo sender](src/model/contact/mail.ts) validates them and applies any category-specific recipient override. | `MAIL-01`, `MAIL-02`, `MAIL-04` |
| FR-07 | Use a validated Reply-To address | [ContactPayload](src/model/contact/payload.ts) validates the submitter's email. The [Brevo sender](src/model/contact/mail.ts) uses it as `replyTo.email`. | `SUB-02`, `MAIL-01` |
| FR-08 | Submit validated enquiries to Brevo | The [Brevo sender](src/model/contact/mail.ts) posts the validated enquiry to the transactional email endpoint with template `1`. | `MAIL-01`, `HTTP-01` |
| FR-09 | Return success only after Brevo accepts the email | The [Brevo sender](src/model/contact/mail.ts) requires HTTP 201 from Brevo. [ContactHandler](src/controller/contact-handler.ts) awaits the submission before returning HTTP 200. | `MAIL-01`, `MAIL-03`, `HTTP-01`, `HTTP-02` |
| FR-10 | Return controlled, meaningful errors | The [error handler](src/error-handler.ts) maps known failures to JSON and uses a generic HTTP 500 response for unexpected failures. | `SUB-07`, `SUB-08`, `MAIL-03`, `HTTP-01` |
| FR-11 | Prevent duplicate email attempts | [SubmissionAttempts](src/model/contact/submission-attempts.ts) atomically reserves the token and enquiry hashes before the [submission flow](src/model/contact/contact-submission.ts) calls Brevo. The reservation lasts 15 minutes. | `SUB-04`, `SUB-05`, `SUB-09`, `HTTP-01` |
| FR-12 | Avoid retrying uncertain email submissions | The [Brevo sender](src/model/contact/mail.ts) makes one HTTP request per claimed attempt and reports an unconfirmed outcome on timeout. [SubmissionAttempts](src/model/contact/submission-attempts.ts) keeps the reservation across connections and restarts. | `SUB-05`, `MAIL-03`, `HTTP-01` |
| FR-13 | Support independent concurrent submissions | The [submission flow](src/model/contact/contact-submission.ts) processes each enquiry independently. [SubmissionAttempts](src/model/contact/submission-attempts.ts) checks uniqueness per token and enquiry without holding a database transaction while Brevo responds. | `SUB-04` |

## Observability

Each `POST /send/message` records one OpenTelemetry server span with timestamped events in processing order. Failures carry a stable `contact.error.code` and the span records the HTTP status when a response was sent. Traces omit form fields, email addresses, challenge tokens, API keys, and provider response bodies.

The [initializer](src/lib/initilisers/index.ts) sets up the standard [OpenTelemetry modules](src/observability). The [contact request observer](src/controller/contact-observation.ts) owns the submission span and records request completion. The parser, submission flow, and Brevo sender record their events on that span.

Brevo outcome events include `contact.email.provider.http.status_code` when Brevo responds. A request that fails before receiving a response includes `contact.email.provider.failure_kind` with `timeout` or `transport`.

| ID | Event | Implementation responsibility | Tests |
| --- | --- | --- | --- |
| OBS-01 | `contact.api.received` | [Request observer](src/controller/contact-observation.ts) starts the span before JSON parsing. | `HTTP-01` |
| OBS-02 | `contact.validation.succeeded` | [Submission flow](src/model/contact/contact-submission.ts) records success after payload validation and before Turnstile. | `HTTP-01` |
| OBS-03 | `contact.validation.failed` | [JSON middleware](src/access/jsonParser.ts), the [error handler](src/error-handler.ts), or the [submission flow](src/model/contact/contact-submission.ts) record content-type, parser, or payload failures. | `HTTP-01` |
| OBS-04 | `contact.turnstile.requested` | [Submission flow](src/model/contact/contact-submission.ts) records the start of server-side verification. | `HTTP-01` |
| OBS-05 | `contact.turnstile.succeeded` | [Submission flow](src/model/contact/contact-submission.ts) records success after Siteverify accepts the token and the verified hostname matches. | `HTTP-01` |
| OBS-06 | `contact.turnstile.failed` | [Submission flow](src/model/contact/contact-submission.ts) records verification rejection or failure. | `HTTP-01` |
| OBS-07 | `contact.email.requested` | [Brevo sender](src/model/contact/mail.ts) records the event immediately before making the request. | `HTTP-01`, `MAIL-03` |
| OBS-08 | `contact.email.accepted` | [Brevo sender](src/model/contact/mail.ts) records acceptance after receiving HTTP 201. | `HTTP-01`, `HTTP-02` |
| OBS-09 | `contact.email.failed` | [Brevo sender](src/model/contact/mail.ts) records a rejection or an unconfirmed outcome. | `HTTP-01`, `MAIL-03` |
| OBS-10 | `contact.api.succeeded` | [Request observer](src/controller/contact-observation.ts) records completion when the successful HTTP response finishes. | `HTTP-01`, `HTTP-02` |
| OBS-11 | `contact.api.failed` | [Request observer](src/controller/contact-observation.ts) records failed responses and client disconnects. It keeps the span open for an in-flight submission so the provider outcome is captured. | `HTTP-01`, `HTTP-02` |
| OBS-12 | `contact.duplicate.detected` | [Submission flow](src/model/contact/contact-submission.ts) records a denied claim or a Turnstile replay confirmed against the submission store. | `HTTP-01` |

## Tests

Each test name starts with the ID used in the tables above.

| Test IDs | Suite | Coverage |
| --- | --- | --- |
| `HTTP-01`–`HTTP-03` | [contact-route.test.ts](test/contact-route.test.ts) | HTTP outcomes, provider ordering, disconnects, trace event order and privacy, and service liveness |
| `SUB-01`–`SUB-09` | [contact.test.ts](test/contact.test.ts) | Validation, Turnstile, duplicate detection, concurrency, restart persistence, and expiry |
| `MAIL-01`–`MAIL-04` | [mail.test.ts](test/mail.test.ts) | Brevo request fields, routing, failure handling, and configuration validation |

Run `npm run typecheck` and `npm test` to verify the service. The HTTP tests use a temporary local listener and an in-memory trace exporter. Cloudflare and Brevo responses are simulated.
