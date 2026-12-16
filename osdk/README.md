<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sculpt-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-actor-v1`
- **Display Name**: Sculpt Actor Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sculptActorGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sculptActorGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SculptPersona` (PK: `entityId`) — The sculptor persona (トウマ / Tōma) that drives generation style, quality bar, and optimization priorities for 3D model output.
- `SculptCandidate` (PK: `entityId`) — A generated 3D model candidate produced by the sculpt loop, pending tournament judging and governance review.
- `TournamentRound` (PK: `entityId`) — A single round of the co-scientist tournament where multiple sculpt candidates are judged against each other.
- `MurakumoJob` (PK: `entityId`) — An asynchronous 3D model generation job submitted to the Murakumo compute backend, tracked through its full lifecycle.
- `AssetGovernor` (PK: `entityId`) — The independent governance layer that enforces admission, validation, and publication rules on sculpted assets.
- `LedgerEntry` (PK: `entityId`) — An append-only ledger record capturing a governance or generation event for full auditability.
