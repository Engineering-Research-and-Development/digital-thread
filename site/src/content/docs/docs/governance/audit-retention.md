---
title: Audit, retention and GDPR
description: Append-only audit logs enforced by the database, retention windows per classification, and GDPR export and erasure.
---

## Audit logs

Three logs record who did what. They are **append-only**: rows can be inserted but not changed or
deleted.

| Log | What it records |
|---|---|
| **Admin audit log** | Every successful write (`POST`, `PUT`, `PATCH`, `DELETE`) by any authenticated user: actor, role at the time, operation, target, client IP and the request body, truncated, with passwords and tokens masked. |
| **Access log** | Every file download, from the web application and from the External API, with the file's classification. |
| **Login audit log** | Every login attempt: e-mail, outcome (success, invalid credentials, locked, inactive), IP address and user agent. |

A failure to write an audit row never blocks the user's request.

### Enforced by the database

The append-only rule is not left to application code. **Database triggers** reject forbidden
operations, in PostgreSQL (through a versioned migration) and in SQLite alike:

| Table | Insert | Update | Delete |
|---|:-:|:-:|:-:|
| Admin audit log | ✓ | ✗ | ✗ |
| Access log | ✓ | ✗ | ✗ |
| Login audit log | ✓ | e-mail only, for GDPR pseudonymisation | ✗ |
| Provenance agents | ✓ | ✗ | ✗ |
| Lineage edges | ✓ | ✗ | ✓, only as a consequence of deleting the file |

The SUPERADMIN audit console shows the three logs with filters and summary metrics.

## Retention

Files can be deleted automatically when they exceed the retention window of their classification.
Windows are measured from the upload time:

| Level | Default window | Override |
|---|---|---|
| `PUBLIC` | 1 year | `RETENTION_DAYS_PUBLIC` |
| `INTERNAL` | 2 years | `RETENTION_DAYS_INTERNAL` |
| `PARTNER` | 5 years | `RETENTION_DAYS_PARTNER` |
| `CONFIDENTIAL` | 7 years | `RETENTION_DAYS_CONFIDENTIAL` |
| `RESTRICTED` | 10 years | `RETENTION_DAYS_RESTRICTED` |

The sweep is **disabled by default**. Set `RETENTION_ENABLED=true` to run it every
`RETENTION_SWEEP_MS` (24 hours by default); a SUPERADMIN can also trigger it on demand. The sweep
deletes the stored object and its metadata; related lineage edges and access requests are removed with
it. Audit logs are never swept.

## GDPR

### Right of access (Art. 15)

`GET /api/v1/retention/export/{userId}` returns the personal data held about a user. Users can export
their own data; a SUPERADMIN can export anyone's.

### Right to erasure (Art. 17)

Erasure follows a [two-person approval](../access-requests/#two-person-approval):

1. a SUPERADMIN files an erasure request for the user (or users file it for themselves);
2. two different SUPERADMIN or OWNER users approve it;
3. a SUPERADMIN executes it.

Execution, in a single transaction, revokes the user's sessions, replaces the e-mail with a
pseudonymous value, clears the name, deactivates the account, invalidates the password and
pseudonymises the e-mail in the login audit log. Work products and audit records are kept, because
they document the collaboration.
