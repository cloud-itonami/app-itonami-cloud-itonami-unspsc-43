<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-unspsc-43 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-unspsc-4-v1`
- **Display Name**: UNSPSC-43 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `unspsc43ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `unspsc43ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Unspsc43SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (UNSPSC-43).
- `Unspsc43ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.HinmokuBoekiBunrui.
- `Unspsc43CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting UNSPSC-43 concepts to external registries.
- `Unspsc43Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for UNSPSC-43.
