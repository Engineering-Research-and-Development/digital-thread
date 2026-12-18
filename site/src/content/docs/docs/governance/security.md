---
title: Security
description: Authentication, single sign-on, API keys, authorisation, encryption of secrets at rest and hardening guidance.
---

## Authentication

### Local accounts

- Passwords are hashed with **bcrypt** and must be at least 8 characters long.
- After **10 failed attempts** an account is locked for **30 minutes**. Every attempt, successful or
  not, is written to the login audit log.
- A successful login returns a short-lived **access token** (JWT, 15 minutes by default) and an opaque
  **refresh token** (7 days by default). Only a hash of the refresh token is stored; it is rotated at
  every refresh, and logging out revokes all of the user's refresh tokens.
- On every request the user is reloaded from the database: role, partner and active status come from
  the database, not from the token, so deactivating a user or changing their role takes effect
  immediately.

### Single sign-on

Digital Thread can delegate login to an **OpenID Connect** identity provider:

- authorization code flow with **PKCE** (S256) and a `state` parameter;
- the role is mapped from a group claim (by default `roles`, with groups such as `dt-superadmin`,
  `dt-owner` and `dt-operator`, or a custom JSON mapping);
- the partner is mapped from a partner claim, matched by partner id or short name;
- users are created on first login and their role and partner are re-synchronised at every login. An
  OWNER or OPERATOR whose partner cannot be mapped is refused;
- logout ends the session at the identity provider too (RP-initiated logout).

### API keys

The [External API](../../integration/external-api/) authenticates with API keys:

- keys have the form `dt_` followed by 48 hexadecimal characters (24 random bytes);
- only the SHA-256 hash is stored; the key is shown once, when it is generated;
- each user has at most one key; generating a new one replaces it, revoking deletes it;
- only active OWNER and OPERATOR users can use a key, and the key carries exactly their role and
  partner. The last-use time is recorded.

## Authorisation

Authorisation combines three checks, described in detail in
[Roles, partners and products](../../concepts/roles/) and
[Classification and access](../classification/):

1. **Role**: which operations a role may perform.
2. **Partner scope**: which iterations and nodes a partner may see and act on, read from the
   iteration's pinned workflow version. The check fails closed.
3. **Classification**: which files a role may read, with expiring grants for exceptions.

The web application and the External API share these checks.

## Secrets at rest

Credentials that Digital Thread must use (it cannot just hash them) are encrypted with
**AES-256-GCM**, with a random IV per value and an authentication tag:

- data-source credentials;
- webhook authentication settings (API keys, OAuth 2.0 client credentials);
- the SMTP configuration.

These values are masked in every API response. The encryption key is read, in order of preference,
from a **HashiCorp Vault** KV v2 secret, from the `SECRETS_KEY_HEX` variable, or, for development only,
derived from the JWT secret (a warning is logged).

## Integrity

- Every stored file has a **SHA-256** hash, returned with each download.
- Iteration manifests can be **signed with Ed25519** using the partner's certificate.
- Webhooks can carry an **HMAC-SHA256 signature** of the body (`X-DT-Signature`).
- Audit and provenance tables are **append-only**, enforced by database triggers.

## Input handling

- A global per-IP **rate limit** (120 requests per minute by default, configurable).
- Request bodies are validated; uploads are limited in size (32 MB of decoded content by default).
- Filenames are reduced to a safe basename and executable or script extensions are refused.
- Unexpected errors return a generic message without internal details.

## Hardening checklist

- Serve the application over **HTTPS** only and restrict `CORS_ORIGIN` to your domain.
- Set a long random `JWT_SECRET` and keep the encryption key in **Vault** (or at least in
  `SECRETS_KEY_HEX`), never the development fallback.
- Prefer **single sign-on** with your organisation's identity provider, and keep the mapping of groups
  to roles under the control of the identity team.
- Replace the default database and object-storage credentials and do not load the demo data.
- Monitor the login audit log for lockouts and the access log for unusual download patterns.

## Reporting a vulnerability

Please do not open public issues for suspected vulnerabilities. Report them privately to the
maintainers through the repository's
[security advisories](https://github.com/Engineering-Research-and-Development/digital-thread/security)
page.
