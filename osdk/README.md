<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-illust — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-illust-v1`
- **Display Name**: Itonami Illustration Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiIllustActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiIllustActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AkariPersona` (PK: `entityId`) — The Akari (アカリ) illustrator persona definition — '線と光にこだわる絵師。網羅より一点突破' — used to seed co-scientist tournament prompts.
- `CosciGenePool` (PK: `entityId`) — Immutable snapshot of illustration gene combinations (style, palette, composition) used by the co-scientist tournament for seed selection.
- `MurakumoGenJob` (PK: `entityId`) — An asynchronous Murakumo fleet job that produces illustration candidates; minutes-scale, managed via lease/tick/budget loop rather than StateGraph.
- `IllustrationArtifact` (PK: `entityId`) — A generated illustration artifact produced by the co-scientist tournament and judged by the AssetGovernor; implements DomainGovernedArtifact.
- `GovernanceLedgerEntry` (PK: `entityId`) — Append-only ledger entry recording governance decisions, following the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment pattern.
- `AssetGovernor` (PK: `entityId`) — The independent governor entity that enforces containment policy over illustration artifacts, running a durable outer loop with lease/tick/budget semantics.
