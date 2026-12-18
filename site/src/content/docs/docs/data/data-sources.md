---
title: Data sources
description: Connecting external systems (REST services, databases, event streams) and binding their data to workflow inputs.
---

A **data source** connects Digital Thread to a system that already holds data the workflow needs: a
PLM or MES REST service, a quality database, a machine or sensor gateway. Data sources are registered
once by a SUPERADMIN and then referenced by the inputs of workflow tasks.

:::note[Maturity]
The HTTP and SQL connectors are functional; the settings screen to manage data sources is being
finalised. MQTT, OPC UA, Kafka and SFTP are part of the model but their connectors are not yet
functional. See [Feature status](../../feature-status/).
:::

## Definition

| Field | Purpose |
|---|---|
| `name`, `type` | Display name and category: `API`, `DATABASE`, `FILE_SYSTEM`, `SENSOR` or `SFTP`. |
| `protocol`, `endpoint` | `HTTP`, `SQL`, `MQTT`, `KAFKA`, `OPC_UA` or `SFTP`, and the address of the system. |
| `authConfig` | Credentials (bearer token, API key and header, database credentials). **Encrypted at rest** and masked in every API response. |
| `protocolConfig` | Protocol details: HTTP method and path, SQL query and driver, topics. |
| `accessMode` | `PULL` (Digital Thread fetches), `PUSH` (the system sends) or both. |
| `tagMapping` | How fields of the source map to workflow inputs: source path, target input, optional transform. |
| `defaultClassification` | Classification of the files produced from this source. |
| `ownerPartner` | The partner the data belongs to. |

Each data source exposes its connection status (`ONLINE`, `OFFLINE`, `ERROR`, `UNKNOWN`) with the time
of the last check and the last error.

## Connectors

| Protocol | Status | Behaviour |
|---|---|---|
| **HTTP / REST** | <span class="dt-badge ok">Available</span> | Connection test with a `HEAD` request; data fetched with `GET` (or the configured method). Fields are selected with dotted paths. Bearer and API-key authentication. |
| **SQL** | <span class="dt-badge ok">Available</span> | Read-only, parameterised queries on PostgreSQL, MySQL/MariaDB or SQLite. The driver (`pg`, `mysql2` or `better-sqlite3`) is loaded on first use and must be added to the backend installation. |
| **MQTT** | <span class="dt-badge planned">Planned</span> | Subscription to topics, including Sparkplug B payloads. |
| **OPC UA** | <span class="dt-badge planned">Planned</span> | Reading variables from OPC UA servers. |
| **Kafka**, **SFTP** | <span class="dt-badge planned">Planned</span> | |

Who can do what:

| Action | Roles |
|---|---|
| Create, edit, delete data sources | SUPERADMIN |
| Test the connection, fetch a sample | SUPERADMIN, OWNER |
| List and view (credentials always masked) | Any authenticated user |

## Binding data to workflow inputs

A task input whose source is `DATASOURCE` is filled through an **input binding**, which describes how
to obtain the value for a given iteration:

| Binding | Resolution |
|---|---|
| `FROM_DATASOURCE_QUERY` | Runs a query (or HTTP request) on the data source. Queries are templates filled with the iteration's metadata, for example a lot or serial number. |
| `FROM_DATASOURCE_EVENT` | Waits for an event pushed by the source system. |
| `FROM_NODE` | Takes the output of another node. |
| `FROM_METADATA` | Uses a value of the iteration's metadata. |
| `MANUAL` | Left to the user. |

A binding also states what to do when the value is missing: wait for an event, fail, or use a default.
Bindings are resolved on request through the API.

## Push ingestion

Systems that produce data on their own schedule can **push** it to Digital Thread. Each pushed event is
correlated to an iteration through a metadata key (by default a lot identifier). Events that match no
iteration are kept in an *unassigned inbox* until someone assigns them.

## Importing from an Asset Administration Shell

Data sources and bindings can be created from an AAS *Asset Interfaces Description* submodel
(IDTA 02017) and its mapping configuration, so assets that already describe their interfaces in AAS do
not have to be configured twice.
