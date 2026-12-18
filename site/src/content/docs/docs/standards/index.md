---
title: Standards overview
description: The open standards Digital Thread implements or integrates with, and the level of support for each.
---

Digital Thread exchanges workflows and their executions through open specifications, so that the
record of a collaboration is not locked into the platform.

| Standard | Scope in Digital Thread | Support |
|---|---|---|
| **Asset Administration Shell**, IEC 63278, metamodel V3.0 | Workflow (type) and iteration (instance) shells, JSON environment and AASX package | Export, import, validation |
| **IDTA 02006** Digital Nameplate v3.0 | Product of an iteration | Export |
| **IDTA 02003** Technical Data v2.0 | Iteration technical data | Export |
| **IDTA 02004** Handover Documentation v2.0 | Documents delivered by an iteration | Export |
| **IDTA 02100** Manufacturing Work Description (draft) | Work description of each task | Export, import |
| **IDTA 02017** Asset Interfaces Description | Creation of [data sources](../data/data-sources/) | Import |
| **AAS Part 2** API | Publication to AAS servers, registration and lookup in registries, registry synchronisation | Client |
| **DTDL v3** | Workflow as interfaces and components, iteration twin | Export, import, validation |
| **AutomationML**, IEC 62714, CAEX 3.0 | Workflow as system-unit classes and links | Export, import, validation |
| **ISA-95** (IEC 62264) | Work-master content of tasks; workflow specification structure | Model |
| **W3C PROV-O** | Provenance of an iteration | Export (Turtle) |
| **OpenAPI 3.0** | Description of the internal and external REST APIs | Published |
| **OpenID Connect** with PKCE | Single sign-on | Integration |
| **Prometheus**, **OpenTelemetry** | Metrics and distributed tracing | Integration |

## Round-trip stability

For each format, Digital Thread checks that a workflow exported and imported again is equivalent to the
original (DT → format → DT). Some information has no place in a given format and is accepted as lossy;
each format page lists it.

## Semantic identifiers

Nodes, inputs and outputs can carry semantic identifiers (AAS `semanticId`, DTDL `@id`, AutomationML
role or attribute references). Exporters emit them, so the documents can be aligned with the concept
dictionaries your organisation uses. Digital Thread also publishes a catalogue of its node types in each
of the three formats (`GET /api/v1/{aas|dtdl|aml}/node-catalog`).

## Pages

- [Asset Administration Shell](aas/): workflow and iteration shells, IDTA submodels, federation.
- [DTDL](dtdl/): interfaces, components, file slots and relationships.
- [AutomationML](automationml/): system-unit classes, interfaces and internal links.
