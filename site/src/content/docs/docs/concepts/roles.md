---
title: Roles, partners and products
description: The three roles, partner-level scoping of data and actions, and the product registry.
---

## Partners

A **partner** is an organisation taking part in the value chain. It has a short name, a full name,
an ISO 3166-1 country code, a display colour and, optionally, an X.509 certificate used to sign
exported manifests. Only a SUPERADMIN creates and edits partners.

## Roles

Every user has exactly one role. OWNER and OPERATOR users belong to exactly one partner; a SUPERADMIN
belongs to none.

| Capability | SUPERADMIN | OWNER | OPERATOR |
|---|:-:|:-:|:-:|
| Manage partners, users and data sources | ✓ | | |
| Configure e-mail, view the audit console | ✓ | | |
| Design workflows and manage node templates | ✓ | ✓ | |
| Start, restart and delete iterations | ✓ | ✓ | |
| Pause and resume iterations | ✓ | | |
| Manage products | all | own partner | read own partner |
| Claim, upload to and complete tasks | ✓ | assigned to own partner | assigned to own partner |
| Decide file access requests | ✓ | files of own partner's products | |
| Read files | all levels | all levels | see [classification](../../governance/classification/) |

## Partner scope

Visibility and actions are limited to the user's partner, and the checks **fail closed**: an unknown
role, a missing partner or an unknown iteration means *access denied*.

- **Iterations** are visible to a partner-bound user when their partner owns the iteration or is
  responsible for at least one of its nodes.
- **Node actions** (claim, upload, complete) require the node to be assigned to the user's partner.
  This applies to OWNER users as well: designing a workflow does not let you execute other partners'
  tasks.
- **Responsibility is read from the iteration's pinned version**, so reassigning a node in the editor
  does not change who may act on runs that already started.
- **Lists** (iterations, files, products) are filtered in the service layer before pagination.

The same rules apply to the [External API](../../integration/external-api/): an API key carries the
identity, role and partner of its owner and never grants more than the web application would.

## Single sign-on

Users can log in with a local password or through an OpenID Connect identity provider. With SSO, the
role and the partner are mapped from claims of the identity token (for example a `roles` group claim
and a `partner` claim) and re-synchronised at every login. See [Security](../../governance/security/).

## Products

A **product** is the asset or component an iteration produces evidence for. It has a unique URN, a
name, a description and an owner partner. An iteration can reference one product of its owner partner;
the product is exported as the *Digital Nameplate* submodel of the iteration's Asset Administration
Shell.
