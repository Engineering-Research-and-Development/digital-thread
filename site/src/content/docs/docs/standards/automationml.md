---
title: AutomationML
description: How workflows map to AutomationML (IEC 62714, CAEX 3.0).
---

Digital Thread exports and imports workflows as **AutomationML** documents (IEC 62714, CAEX 3.0,
`.aml` XML files), the exchange format of plant-engineering tools.

## Mapping

| AutomationML element | Digital Thread |
|---|---|
| `SystemUnitClassLib` | Library of the workflow's node definitions |
| `SystemUnitClass` | A node |
| `RoleRequirements` / `RefBaseRoleClassPath`, `Attribute[kind]` | The node kind (`TRIGGER`, `TASK`, `GATEWAY`) |
| `Attribute[name]`, `Attribute[responsiblePartnerIds]` | Node name and responsible partners |
| `ExternalInterface` with base class `FileInput` | An input, with its accepted file types and source |
| `ExternalInterface` with base class `FileOutput` | An output, with its accepted file types |
| `InstanceHierarchy` / `InternalElement` | Node instances and their position on the canvas |
| `InternalLink` | An edge between two nodes |
| `RoleClassLib` `DigitalThreadRoles` | The catalogue of node categories |

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/aml/machines/{id}` | Export a workflow |
| `POST` | `/api/v1/aml/validate` | Validate a document, with coded findings |
| `POST` | `/api/v1/aml/import` | Import a workflow |
| `GET` | `/api/v1/aml/node-catalog` | Catalogue of node types as AutomationML classes |

AutomationML is used for workflow definitions; iterations are exchanged through
[AAS](../aas/) or [DTDL](../dtdl/).

The minimum importable document is in the repository at `backend/docs/aml-minimum-example.md`.
