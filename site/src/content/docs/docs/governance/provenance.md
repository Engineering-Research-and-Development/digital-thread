---
title: Provenance and lineage
description: How Digital Thread records who produced what from which inputs, and how the record maps to W3C PROV-O.
---

Provenance answers the question every auditor asks: *where did this file come from?* Digital Thread
records it as a by-product of normal work, without asking users to fill anything in.

## What is recorded

| Moment | Record |
|---|---|
| A user uploads a deliverable | A **user agent** is associated with the node that produced the file. |
| Software executes a task | A **software agent** is recorded with the handler name, its version and the execution parameters, before the handler runs. |
| A task completes | **Lineage edges** link every input file of the task to every output file (`wasDerivedFrom`). |
| An iteration is restarted from a node | The new iteration is linked to the one it was forked from. |

OWNER and SUPERADMIN users can also add lineage edges explicitly (for example `wasRevisionOf` between
two versions of a document) and rebuild the lineage of an iteration.

Every file also carries its SHA-256 hash and its classification, and every iteration has a timeline of
the events that happened during the run.

Agents and lineage edges are protected against modification by database triggers: once written, they
cannot be updated (agents cannot be deleted either). See
[Audit, retention and GDPR](../audit-retention/).

## Mapping to W3C PROV-O

The provenance of an iteration is exported with the [PROV-O](https://www.w3.org/TR/prov-o/) vocabulary:

| Digital Thread | PROV-O |
|---|---|
| Iteration | `prov:Activity`, with start and end times. A restarted iteration `prov:wasInformedBy` its parent. |
| Node execution | `prov:Activity`, `prov:wasAssociatedWith` its agent, `prov:used` its input files, `prov:wasInformedBy` the iteration. |
| Agent (person or software) | `prov:SoftwareAgent`, with the agent type as an extension property. |
| File | `prov:Entity`, `prov:generatedAtTime`, `prov:wasGeneratedBy` the node execution, with its content hash and classification as extension properties. |
| Lineage edge | `prov:wasDerivedFrom`, `prov:wasRevisionOf`, `prov:used` or `prov:wasGeneratedBy`. |

Identifiers use the `urn:digital-thread:` namespace.

## Views and exports

| Output | Where |
|---|---|
| **Provenance story**: a plain-language account of an iteration | Web application (SUPERADMIN, OWNER) |
| **Lineage graph**: upstream and downstream files of a file | Web application |
| **PROV-O Turtle** | `GET /api/v1/provenance/iteration/{id}.ttl` |
| **Typed JSON graph** | `GET /api/v1/provenance/iteration/{id}/graph` |
| **Story JSON** | `GET /api/v1/provenance/iteration/{id}/story` |
| **AAS submodel** | The iteration's Asset Administration Shell contains a `ProvenanceLog` submodel; see [AAS](../../standards/aas/). |

## Manifests

When an iteration completes, Digital Thread generates a **manifest** that lists its files with their
SHA-256 hashes. The manifest can be signed with the Ed25519 key of the partner's certificate, so a
recipient can verify both the integrity of the files and who issued the list.
