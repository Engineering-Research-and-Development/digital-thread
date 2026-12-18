---
title: DTDL
description: How workflows and iterations map to the Digital Twins Definition Language v3.
---

Digital Thread exports and imports workflows as **DTDL v3** models: a JSON-LD array of interface
definitions, usable with digital-twin platforms that speak DTDL.

## Mapping

| DTDL element | Digital Thread |
|---|---|
| `Interface` (workflow root) | The workflow |
| `Component` inside the workflow interface | A node |
| `Interface` referenced by a component | The node's type, with a `kind` property (`TRIGGER`, `TASK`, `GATEWAY`) |
| `Component` with schema `dtmi:digitalthread:dt:FileSlot;1` | An input or output file slot |
| `Property` `accepts` on a file slot | Accepted file types |
| `Relationship` `flowsTo` | The connection type between nodes |
| `Property` `edgesJson` on the workflow interface | The edges, serialised in the property's `comment` |
| `Property` `groupsJson` on the workflow interface | The visual groups (optional) |
| `Telemetry` `status` | The node's runtime status |
| `Telemetry` `progress` | The node's progress (0.0–1.0) |

DTDL has no native list of links, so the importer reads the edge list from the `comment` of the
`edgesJson` property, and the groups from `groupsJson` in the same way.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/v1/dtdl/machines/{id}` | Export a workflow |
| `GET` | `/api/v1/dtdl/iteration/{id}` | Export an iteration as a twin |
| `POST` | `/api/v1/dtdl/validate` | Validate a document, with coded findings |
| `POST` | `/api/v1/dtdl/import` | Import a workflow |
| `GET` | `/api/v1/dtdl/node-catalog` | Catalogue of node types as DTDL interfaces |

## Minimum document

A workflow with two tasks connected by one edge:

```json
[
  {
    "@context": "dtmi:dtdl:context;3",
    "@id": "dtmi:example:workflow:DesignReview;1",
    "@type": "Interface",
    "displayName": "Design review",
    "contents": [
      { "@type": "Component", "name": "design", "displayName": "Design", "schema": "dtmi:example:node:Design;1" },
      { "@type": "Component", "name": "review", "displayName": "Review", "schema": "dtmi:example:node:Review;1" },
      {
        "@type": "Relationship",
        "name": "flowsTo",
        "properties": [
          { "@type": "Property", "name": "sourceId", "schema": "string" },
          { "@type": "Property", "name": "targetId", "schema": "string" }
        ]
      },
      {
        "@type": "Property",
        "name": "edgesJson",
        "schema": "string",
        "writable": true,
        "comment": "[{\"id\":\"e1\",\"source\":\"design\",\"target\":\"review\"}]"
      }
    ]
  },
  {
    "@context": "dtmi:dtdl:context;3",
    "@id": "dtmi:example:node:Design;1",
    "@type": "Interface",
    "displayName": "Design",
    "contents": [
      { "@type": "Property", "name": "kind", "schema": "string", "writable": false },
      { "@type": "Telemetry", "name": "status", "schema": "string" },
      { "@type": "Telemetry", "name": "progress", "schema": "double" }
    ]
  },
  {
    "@context": "dtmi:dtdl:context;3",
    "@id": "dtmi:example:node:Review;1",
    "@type": "Interface",
    "displayName": "Review",
    "contents": [
      { "@type": "Property", "name": "kind", "schema": "string", "writable": false },
      { "@type": "Telemetry", "name": "status", "schema": "string" },
      { "@type": "Telemetry", "name": "progress", "schema": "double" }
    ]
  }
]
```

The annotated reference, with file slots, validation rules and common errors, is in the repository at
`backend/docs/dtdl-minimum-example.md`. Use `POST /api/v1/dtdl/validate` to check a document before
importing it.
