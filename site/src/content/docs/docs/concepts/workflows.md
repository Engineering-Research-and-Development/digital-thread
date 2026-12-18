---
title: Workflow model
description: Workflows, immutable versions, iterations, node kinds and the input/output file contract.
---

A **workflow** describes how several organisations collaborate on a product: which steps exist, who
is responsible for each, which files every step needs and delivers, and in which order the steps run.

## From definition to execution

| Concept | What it is |
|---|---|
| **Workflow** | The editable definition: nodes, edges between them and visual groups. Edited in the graphical editor by OWNER and SUPERADMIN users. |
| **Version** | An immutable snapshot of the workflow with a version number. |
| **Iteration** | One execution of the workflow, pinned to a version, owned by a partner and optionally linked to a [product](../roles/#products). |
| **Node state** | The runtime state of one node inside one iteration: its status, the files it produced, who claimed it, its progress and logs. |
| **Timeline** | The chronological record of everything that happened in an iteration. |

### Versioning rule

Saving a workflow edits its latest version in place **as long as no iteration uses it**. As soon as
an iteration is pinned to a version, the next save creates a new version instead. Iterations always
read their pinned version, never the editable definition, so:

- changing a workflow never alters an iteration that is already running;
- the responsibilities, file contracts and classifications that applied to a run can always be
  reconstructed;
- two versions can be compared node by node (added, removed and changed elements).

## Nodes

Every node has one of three kinds:

| Kind | Purpose |
|---|---|
| **TRIGGER** | Starts the flow. A trigger has outputs but no inputs. |
| **TASK** | A unit of work performed by one or more responsible partners. It consumes input files and must deliver output files. |
| **GATEWAY** | A routing point evaluated by the engine. An **AND** gateway passes when every incoming input received at least one file; an **OR** gateway passes when any did. On pass, the received files are forwarded to the next nodes. |

A node also carries a name, a description, tags, the list of **responsible partners**, an optional
group and, for tasks, a **work description** (see below). Several partners can share one node.

### The file contract

The core of the model is that each task declares the files it exchanges.

**Inputs**

| Field | Meaning |
|---|---|
| `name`, `description` | What the file is. |
| `required` | Whether the task can be completed without it. |
| `cardinality` | `ONE` or `MANY` files. |
| `fileTypes` | Accepted extensions (for example `.step`, `.stl`, `.pdf`). |
| `source` | Where the file comes from: `MANUAL` (uploaded by the partner), `PREDECESSOR` (an output of a previous node) or `DATASOURCE` (an external system, see [Data sources](../../data/data-sources/)). |

**Outputs**

| Field | Meaning |
|---|---|
| `name`, `description`, `required`, `cardinality`, `fileTypes` | As for inputs. A task cannot be completed until every required output has a file. |
| `defaultClassification` | The [classification level](../../governance/classification/) given to every file uploaded to this output. It is set by the workflow designer; the uploader cannot change it. |

When a node becomes actionable, its `PREDECESSOR` inputs are resolved automatically: the files
produced upstream are made available to the partner that has to use them.

### Work description

Each task can describe the job in the vocabulary of ISA-95 *work masters*, which is also the content
of the IDTA 02100 *Manufacturing Work Description* submodel:

- hierarchy scope and work type (production, maintenance, quality, inventory or mixed);
- planned duration;
- parameters;
- personnel, equipment, physical-asset and material specifications.

The work description is exported with the workflow as an Asset Administration Shell submodel, one per
task. See [Asset Administration Shell](../../standards/aas/).

### Semantic identifiers

Nodes, inputs and outputs can carry semantic identifiers for AAS, DTDL and AutomationML, so that
exported documents reference the concepts your organisation already uses.

## Templates and groups

- **Node templates** are reusable, pre-configured tasks (icon, colour, default partner, preset inputs
  and outputs) shown in the editor palette next to the three generic node kinds.
- **Groups** are visual containers that organise large workflows. They have no effect on execution and
  are frozen into each version together with the nodes.
