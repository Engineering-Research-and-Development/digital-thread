---
title: Notifications and webhooks
description: Subscribe users and external systems to workflow events by e-mail or webhook, with signatures, retries and delivery history.
---

Users subscribe to **semantic events** and choose how to receive them: by **e-mail** or by **webhook**
to an external system. Recipients are chosen by responsibility (the partner assigned to a node, the
owner of an iteration, the deciders of a request), so nobody receives events about work they are not
part of.

## Events

| Event | Fired when | Who can subscribe |
|---|---|---|
| `node.actionable` | A task becomes actionable for a partner | Everyone |
| `iteration.completed` | An iteration finishes | Everyone |
| `file.access_decided` | An access request is approved or rejected | Everyone |
| `node.advanced` | A node changes status | OWNER, SUPERADMIN |
| `iteration.started` | An iteration starts | OWNER, SUPERADMIN |
| `file.access_requested` | Someone asks for access to a file | OWNER, SUPERADMIN |
| `file.saved` | A file is stored | SUPERADMIN |

Event payloads respect the [access matrix](../../governance/classification/): file details are left out
when the recipient is not allowed to read the file.

## E-mail

E-mails carry a plain-language summary of the event with a link to the application. The SMTP server is
configured by a SUPERADMIN in the settings, or with the `SMTP_URL` and `SMTP_FROM` variables.

## Webhooks

A webhook subscription sends a JSON payload with an HTTP `POST` to your endpoint. Every request carries:

| Header | Content |
|---|---|
| `X-DT-Event-Type` | The event type, for example `node.actionable`. |
| `X-DT-Delivery-Id` | A unique id of the delivery, to make your handler idempotent. |
| `X-DT-Signature` | `sha256=` followed by the HMAC-SHA256 of the raw body, computed with the subscription's secret (when a secret is set). |

Your endpoint can also require authentication from Digital Thread: a static API key in a header of your
choice, or **OAuth 2.0 client credentials** (Digital Thread obtains and caches the token). These
credentials are encrypted at rest.

### Verifying the signature

```js
import { createHmac, timingSafeEqual } from 'node:crypto'

function isValid(rawBody, signatureHeader, secret) {
  const expected = 'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex')
  const a = Buffer.from(expected)
  const b = Buffer.from(signatureHeader ?? '')
  return a.length === b.length && timingSafeEqual(a, b)
}
```

Compute the HMAC on the raw request body, before parsing the JSON.

### Delivery and retries

- Each attempt times out after **10 seconds**.
- Network errors, timeouts, `5xx` and `429` responses are retried, up to **3 attempts** in total, after
  5 and 30 seconds.
- Every attempt is stored in the **delivery history**, which users can consult for their own
  subscriptions (and a SUPERADMIN for all of them).
- Subscriptions can be tested from the application or the API before going live.

## API

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/notifications/events` | Event types available to the caller |
| `GET`, `POST` | `/api/v1/notifications/subscriptions` | List and create your subscriptions |
| `PATCH`, `DELETE` | `/api/v1/notifications/subscriptions/{id}` | Change or remove a subscription |
| `POST` | `/api/v1/notifications/subscriptions/{id}/test` | Send a test delivery |
| `GET` | `/api/v1/notifications/history` | Delivery history |
