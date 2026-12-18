---
title: Feature status
description: Which capabilities are available in the user interface, which are available through the API only, and which are planned.
---

Digital Thread is under active development. This page states the maturity of each capability, so you
know what to expect from the current release.

| Status | Meaning |
|---|---|
| <span class="dt-badge ok">Available</span> | Implemented and usable from the web application. |
| <span class="dt-badge wip">UI in progress</span> | Implemented in the backend; the screen is visible but still disabled. |
| <span class="dt-badge api">API</span> | Implemented in the backend and reachable through the REST API only. |
| <span class="dt-badge planned">Planned</span> | Designed and partly scaffolded, not yet functional. |

## Workflows and execution

| Capability | Status |
|---|---|
| Graphical workflow editor (triggers, tasks, AND/OR gateways, groups) | <span class="dt-badge ok">Available</span> |
| Input/output file contract per task, partner assignment | <span class="dt-badge ok">Available</span> |
| Domain node templates in the editor palette | <span class="dt-badge wip">UI in progress</span> |
| Immutable workflow versions and version history | <span class="dt-badge ok">Available</span> |
| Side-by-side comparison of two versions | <span class="dt-badge wip">UI in progress</span> |
| Iterations: start, claim, upload, complete, live updates | <span class="dt-badge ok">Available</span> |
| Restart an iteration from a chosen node | <span class="dt-badge ok">Available</span> |
| Products registry linked to iterations | <span class="dt-badge ok">Available</span> |
| Automatic (software-executed) tasks | <span class="dt-badge planned">Planned</span>: handler framework and provenance recording in place |

## Files and data

| Capability | Status |
|---|---|
| Classified uploads and downloads, file versions, SHA-256 integrity | <span class="dt-badge ok">Available</span> |
| File explorer with raw uploads | <span class="dt-badge ok">Available</span> |
| In-browser preview (3D CAD and meshes, PDF, JSON) | <span class="dt-badge wip">UI in progress</span> |
| Data sources: HTTP/REST and SQL connectors | <span class="dt-badge wip">UI in progress</span> |
| Data sources: MQTT, OPC UA, Kafka, SFTP connectors | <span class="dt-badge planned">Planned</span> |
| Push ingestion with correlation to iterations | <span class="dt-badge api">API</span> |

## Governance

| Capability | Status |
|---|---|
| Role × classification access matrix, partner scope | <span class="dt-badge ok">Available</span> |
| File access requests and expiring grants | <span class="dt-badge ok">Available</span> |
| Governance dashboard for deciders | <span class="dt-badge wip">UI in progress</span> |
| Provenance story, lineage graph | <span class="dt-badge ok">Available</span> |
| PROV-O Turtle export | <span class="dt-badge api">API</span> |
| Audit console (admin actions, downloads, logins, metrics) | <span class="dt-badge wip">UI in progress</span> |
| Retention policy per classification, GDPR export and erasure | <span class="dt-badge api">API</span> |
| Iteration compliance report and product passport (JSON) | <span class="dt-badge api">API</span> |
| Change requests and non-conformances | <span class="dt-badge api">API</span> |

## Interoperability and integration

| Capability | Status |
|---|---|
| AAS V3.0 export and import (JSON, AASX), IDTA submodels | <span class="dt-badge wip">UI in progress</span> |
| DTDL v3 and AutomationML export and import | <span class="dt-badge wip">UI in progress</span> |
| In-app standards reference | <span class="dt-badge wip">UI in progress</span> |
| AAS server and registry federation | <span class="dt-badge api">API</span> |
| External REST API (API key) | <span class="dt-badge api">API</span>: the endpoints are live; key management in the profile page is in progress |
| Notifications: e-mail and webhooks | <span class="dt-badge wip">UI in progress</span> |
| OpenID Connect single sign-on | <span class="dt-badge ok">Available</span> |
| Prometheus metrics, OpenTelemetry tracing | <span class="dt-badge ok">Available</span>: dashboard in progress |

The source of truth for this list is the "Work in progress" section of the repository README.
