import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAkariPersona = defineObject({
  apiName: "AkariPersona",
  displayName: "Akari Persona",
  pluralDisplayName: "Akari Personas",
  description: "The Akari (アカリ) illustrator persona definition — '線と光にこだわる絵師。網羅より一点突破' — used to seed co-scientist tournament prompts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaRomaji: str(),
    personaTagline: str(),
    styleWeight: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCosciGenePool = defineObject({
  apiName: "CosciGenePool",
  displayName: "Cosci Gene Pool",
  pluralDisplayName: "Cosci Gene Pools",
  description: "Immutable snapshot of illustration gene combinations (style, palette, composition) used by the co-scientist tournament for seed selection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolVersion: int(),
    geneCount: int(),
    frozenAt: ts(),
    isFrozen: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGenJob = defineObject({
  apiName: "MurakumoGenJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An asynchronous Murakumo fleet job that produces illustration candidates; minutes-scale, managed via lease/tick/budget loop rather than StateGraph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobStatus: str(),
    candidateCount: int(),
    budgetTokens: int(),
    tokensConsumed: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIllustrationArtifact = defineObject({
  apiName: "IllustrationArtifact",
  displayName: "Illustration Artifact",
  pluralDisplayName: "Illustration Artifacts",
  description: "A generated illustration artifact produced by the co-scientist tournament and judged by the AssetGovernor; implements DomainGovernedArtifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactTitle: str(),
    judgeScore: dbl(),
    isApproved: bool(),
    isPublished: bool(),
    generatedAt: ts(),
    approvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "Append-only ledger entry recording governance decisions, following the sealed intelligence ⊣ independent governor ⊣ append-only ledger containment pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryType: str(),
    decisionDigest: str(),
    governorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernor = defineObject({
  apiName: "AssetGovernor",
  displayName: "AssetGovernor",
  pluralDisplayName: "AssetGovernors",
  description: "The independent governor entity that enforces containment policy over illustration artifacts, running a durable outer loop with lease/tick/budget semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    loopIteration: int(),
    budgetRemaining: dbl(),
    isLoopActive: bool(),
    lastTickAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernorOverseesArtifact = defineLink({
  apiName: "governorOverseesArtifact",
  one: {
    object: objAssetGovernor,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIllustrationArtifact,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGenePoolSeedsJob = defineLink({
  apiName: "genePoolSeedsJob",
  one: {
    object: objCosciGenePool,
    metadata: {
      apiName: "seededJobs",
      displayName: "seededJobs",
      pluralDisplayName: "seededJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGenJob,
    metadata: {
      apiName: "sourceGenePool",
      displayName: "sourceGenePool",
      pluralDisplayName: "sourceGenePool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJobProducesArtifact = defineLink({
  apiName: "jobProducesArtifact",
  one: {
    object: objMurakumoGenJob,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIllustrationArtifact,
    metadata: {
      apiName: "originatingJob",
      displayName: "originatingJob",
      pluralDisplayName: "originatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactRecordedInLedger = defineLink({
  apiName: "artifactRecordedInLedger",
  one: {
    object: objIllustrationArtifact,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceLedgerEntry,
    metadata: {
      apiName: "recordedArtifact",
      displayName: "recordedArtifact",
      pluralDisplayName: "recordedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersonaInformsGenePool = defineLink({
  apiName: "personaInformsGenePool",
  one: {
    object: objAkariPersona,
    metadata: {
      apiName: "informedPools",
      displayName: "informedPools",
      pluralDisplayName: "informedPools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCosciGenePool,
    metadata: {
      apiName: "informingPersona",
      displayName: "informingPersona",
      pluralDisplayName: "informingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiIllustActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiIllustActorGovernedRecords",
      displayName: "itonamiIllustActorGovernedRecords",
      pluralDisplayName: "itonamiIllustActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAkariPersona,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiIllustActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiIllustActorDomainItems",
      displayName: "itonamiIllustActorDomainItems",
      pluralDisplayName: "itonamiIllustActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAkariPersona,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveArtifact = defineCreateObjectAction({
  objectType: objIllustrationArtifact,
  apiName: "approve-artifact",
  displayName: "Approve Illustration Artifact",
  description: "AssetGovernor approves a judged illustration artifact, setting isApproved=true and recording a governance ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactTitle: reqStr(),
    judgeScore: reqDbl(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFreezeGenePool = defineCreateObjectAction({
  objectType: objCosciGenePool,
  apiName: "freeze-gene-pool",
  displayName: "Freeze Cosci Gene Pool",
  description: "Freezes the current gene pool snapshot, making it immutable for downstream Murakumo generation jobs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    poolVersion: reqInt(),
    geneCount: reqInt(),
    frozenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJudgePersonaFit = defineCreateObjectAction({
  objectType: objAkariPersona,
  apiName: "judge-persona-fit",
  displayName: "Judge Persona Fit",
  description: "Runs a co-scientist tournament round to evaluate how well the Akari persona fits the current gene pool style parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaName: reqStr(),
    personaRomaji: reqStr(),
    personaTagline: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoGenJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Generation Job",
  description: "Submits a new asynchronous illustration generation job to the Murakumo fleet with budget and gene pool references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobStatus: reqStr(),
    candidateCount: reqInt(),
    budgetTokens: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTickGovernorLoop = defineCreateObjectAction({
  objectType: objAssetGovernor,
  apiName: "tick-governor-loop",
  displayName: "Tick Governor Loop",
  description: "Advances the durable outer loop by one iteration, checking pending artifacts and updating budget and iteration counters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    loopIteration: reqInt(),
    budgetRemaining: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
