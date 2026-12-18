---
title: Files and storage
description: How files are uploaded, validated, versioned, stored, hashed and previewed.
---

Files are the currency of a digital thread: CAD models, meshes, simulation results, inspection
reports, certificates. Digital Thread stores them in an object store and keeps their metadata,
classification and history in the database.

## Uploading

There are two kinds of upload:

| Kind | Where it goes | Classification |
|---|---|---|
| **Node output** | An output of a task in a running iteration | Taken from the output's `defaultClassification` in the pinned workflow version. The uploader's value is ignored. |
| **Raw upload** | The file explorer, not attached to any node | Chosen by the uploader, capped at `PARTNER`. |

Uploads are sent as JSON with the content encoded in base64, which keeps the API uniform for browsers
and scripts. Before storing a file, the backend:

- checks that the caller's partner may act on the node;
- reduces the filename to a safe basename (no paths, no control characters, at most 200 characters);
- rejects executable and script extensions;
- enforces the output's list of accepted file types, when the workflow defines one;
- enforces the maximum size (`MAX_UPLOAD_BYTES`, 32 MB by default) on the decoded content.

## Versions and integrity

- Uploading a file with the same name to the same output creates a **new version**; previous versions
  stay available.
- A **SHA-256 hash** is computed when the file is stored. Downloads return it in the
  `X-Content-SHA256` header, so clients can verify what they received.
- When an iteration completes, a **manifest** lists its files with their hashes; it can be signed with
  the partner's key (see [Provenance and lineage](../../governance/provenance/#manifests)).

## Storage

Storage goes through a single provider interface with two implementations:

| Provider | Configuration |
|---|---|
| **Filesystem** (`fs`, default) | Files under `STORAGE_PATH`, inside a directory named after the bucket. |
| **S3-compatible** (`minio`) | Any MinIO or S3-compatible endpoint; the Docker Compose setup enables bucket versioning. |

Node outputs follow a predictable key layout, identical on both providers:

```text
{bucket}/{iterationId}/nodes/{nodeId}/{outputId}/v{version}/{filename}
```

## Reading files

Every read passes the access check described in
[Classification and access](../../governance/classification/) and every download is recorded in the
append-only access log. Users who cannot read a file can still see that it exists and
[request access](../../governance/access-requests/).

## Preview

The web application previews files in the browser, without uploading them to third-party services:

| Format | Viewer |
|---|---|
| STEP, IGES, BREP | OpenCASCADE compiled to WebAssembly |
| STL, OBJ, PLY, glTF/GLB, 3MF | three.js |
| PDF | Built-in browser viewer |
| JSON | Formatted tree |

Native formats of proprietary CAD systems are not previewed; export them to STEP.
