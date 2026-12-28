# Specification Classification

The unit of review is a requirement together with all its scenarios. Ask what obligation would survive a change of implementation and who relies on it. Evidence can come from the capability's purpose, related requirements, supported interfaces, tests, documentation, active changes, or the operator.

| Classification | Evidence | Recommended action |
| --- | --- | --- |
| **KEEP** | Externally observable behavior, an API contract, a required architectural invariant, or an explicit performance or correctness guarantee. | Identify the obligation and retain its scenarios. |
| **MOVE** | A useful implementation decision, internal architecture description, development convention, or operational instruction belongs in maintained project documentation. | Name the exact destination and section, such as an existing design record, contributor guide, or runbook. Identify a proposed new destination explicitly. |
| **REMOVE** | An incidental one-off test script, development tool, temporary experiment, expired implementation constraint, or demonstrably redundant or obsolete requirement has no remaining independent obligation. | Cite the evidence for removal. For duplicates, name the surviving requirement and show how it covers every distinct scenario. |
| **REVIEW** | Intent, ownership, current relevance, or the effect of removing the requirement remains uncertain. | Ask a specific question that would decide the disposition. Defer action until resolved. |

## Difficult cases

- **Mixed requirements.** Classify the whole requirement as KEEP when it contains a durable guarantee. Identify the exact incidental clause separately in the recommended action. Seek approval for that limited edit and preserve all distinct obligations and scenarios. If separation might change meaning, use REVIEW.
- **Architecture.** A mandatory isolation boundary is an invariant. A description of today's module layout usually belongs in engineering documentation. Ask whether an alternative design could meet the same contract.
- **Tools and tests.** A developer tool can itself be the supported product. A one-time test may also be the only place a correctness guarantee is stated. Preserve the supported behavior independently of the mechanism used to verify it.
- **Obsolescence.** Age, lack of recent edits, or a missing implementation alone cannot establish that a requirement has expired. An implementation gap may be a bug.

For example, a viewer requirement might prescribe both loopback-only access and a particular Node.js listener override. Keep the access boundary and its scenarios. Recommend moving the override details to the viewer's implementation notes if they remain useful.
