---
title: Classification and access
description: The five classification levels, how a file gets its level and the role × classification access matrix.
---

Every file in Digital Thread carries a **classification level**. Together with the user's role and
partner, the level decides who can read the file.

## Levels

| Rank | Level | Typical content |
|:-:|---|---|
| 0 | `PUBLIC` | Material that may leave the consortium: brochures, public datasheets. |
| 1 | `INTERNAL` | Working files shared among all participants. **Default** level. |
| 2 | `PARTNER` | Files meant for the partners directly involved in a step. |
| 3 | `CONFIDENTIAL` | Intellectual property of one organisation: detailed designs, process recipes. |
| 4 | `RESTRICTED` | The most sensitive material, such as export-controlled data. |

## How a file gets its level

- **Task outputs.** The workflow designer sets a `defaultClassification` on each output. Every file
  uploaded to that output gets that level, taken from the **pinned version** of the workflow. The value
  sent by the uploader is ignored, so a partner cannot downgrade a deliverable by mistake or on purpose.
- **Raw uploads** from the file explorer use the level chosen by the uploader, capped at `PARTNER`.
- **Data sources** assign their own default level to the files they produce.

## Access matrix

| Role | PUBLIC | INTERNAL | PARTNER | CONFIDENTIAL | RESTRICTED |
|---|:-:|:-:|:-:|:-:|:-:|
| SUPERADMIN | ✓ | ✓ | ✓ | ✓ | ✓ |
| OWNER | ✓ | ✓ | ✓ | ✓ | ✓ |
| OPERATOR | ✓ | ✓ | scoped | grant | grant |

- **scoped**: an OPERATOR reads a `PARTNER` file only when one of their partner's nodes produced it, or
  consumes it as a predecessor input. For raw uploads, the file must come from the same partner.
- **grant**: an OPERATOR reads `CONFIDENTIAL` and `RESTRICTED` files only with an approved, unexpired
  [access request](../access-requests/).
- OWNER users work within the iterations of their own partner's products: the file explorer lists the
  files of those iterations.

When an OPERATOR sees a `CONFIDENTIAL` or `RESTRICTED` file in a list, its storage path, source details
and content hash are redacted.

## Where the check applies

The same check runs on every read path: downloads in the web application, file metadata, the
[External API](../../integration/external-api/) and the payloads of
[notifications](../../integration/notifications/), which omit file details the recipient cannot read.
Every download is recorded in the append-only [access log](../audit-retention/).

## Choosing levels for a workflow

- Start from `INTERNAL` and raise the level only for outputs that carry real intellectual property.
- Use `PARTNER` for files that only the next step needs.
- Remember that OPERATOR users of other partners need an access grant for `CONFIDENTIAL` outputs: if a
  downstream task always needs a file, consider whether its level is right.
- Retention windows depend on the level: see [Retention](../audit-retention/#retention).
