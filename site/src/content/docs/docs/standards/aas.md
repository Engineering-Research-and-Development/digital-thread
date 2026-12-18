---
title: Asset Administration Shell
description: How workflows and iterations are exported to and imported from AAS V3.0 environments, with IDTA submodel templates and AAS federation.
---

Digital Thread produces standard **AAS V3.0 environments** (IEC 63278, metamodel Part 1, JSON
serialisation) and packages them as **AASX** files (an OPC package with the JSON environment as its
specification part). Two kinds of shell exist, following the AAS type/instance distinction.

## Workflow shell (type)

`GET /api/v1/aas/machines/{id}` (JSON) or `.../aasx` (package) exports a workflow as an environment
containing:

- one Asset Administration Shell with `assetKind: Type`, representing the workflow;
- a **`WorkflowDefinition`** submodel: nodes, their input/output file contract, edges, gateway logic and
  groups. This is the ISA-95 *workflow specification*: which jobs exist and in which order;
- one **Manufacturing Work Description** submodel (IDTA 02100) per task: the ISA-95 *work master*,
  describing what the job needs in personnel, equipment, physical assets, material and parameters.
  Triggers and gateways are not jobs and have none;
- one concept description per semantic identifier used in the document.

The work description of a single task can also be downloaded on its own, as JSON or AASX, from the
editor or with `GET /api/v1/aas/machines/{id}/nodes/{nodeId}/mwd`.

:::note[Draft template]
IDTA 02100 *Manufacturing Work Description* is a draft submodel template that IDTA has not yet
published. Digital Thread follows the draft v1.0; its semantic identifiers are provisional and will be
aligned when the template is released.
:::

## Iteration shell (instance)

`GET /api/v1/aas/iteration/{id}/shell` (JSON) or `.../aasx` exports one run as an instance shell, built
from the iteration's pinned workflow version:

| Submodel | Content |
|---|---|
| **Digital Nameplate** (IDTA 02006 v3.0) | The product the iteration produced evidence for, when one is linked. |
| **Technical Data** (IDTA 02003 v2.0) | Technical properties of the iteration. |
| **Handover Documentation** (IDTA 02004 v2.0) | The documents delivered by the iteration. |
| **Manufacturing Work Description** | One per task, with definition type `instance`. |
| **ProvenanceLog** | The [PROV-O provenance](../../governance/provenance/) of the run. |
| **WorkflowExecution** | Node statuses and the execution record. |

Personal data such as e-mail addresses are not included in the export.

## Import and validation

`POST /api/v1/aas/import` accepts three kinds of document:

1. an **environment** with a `WorkflowDefinition` submodel and Manufacturing Work Descriptions, as
   produced by the export;
2. the **legacy envelope** produced by earlier versions of Digital Thread;
3. documents containing **only Manufacturing Work Descriptions**: each becomes a task, without
   connections, ready to be wired in the editor.

`POST /api/v1/aas/validate` checks a document without importing it and returns coded findings.

### Accepted losses

A round trip through AAS does not preserve:

- canvas layout: node positions, group colours and geometry;
- values derived during export (for example personnel entries generated from the responsible partners);
- the description, MIME types, maximum size and default classification of inputs and outputs, which
  the `WorkflowDefinition` submodel does not carry.

## Federation

Digital Thread can take part in an AAS ecosystem through the AAS Part 2 HTTP API:

- **publish** shells and submodels to an AAS server and **register** them in an AAS registry;
- **look up** shells in the registry;
- **synchronise** federated registry peers into a local catalogue at a configurable interval.

Configure the endpoints with `AAS_SERVER_BASE_URL` and `AAS_REGISTRY_BASE_URL`; when they are not set,
federation calls are skipped.

Assets that describe their interfaces with an **Asset Interfaces Description** submodel (IDTA 02017) can
be imported as [data sources](../../data/data-sources/#importing-from-an-asset-administration-shell).
