import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-illust under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAkariPersona = defineObject({
  apiName: "AkariPersona",
  displayName: "Akari Persona",
  pluralDisplayName: "Akari Personas",
  description: "The Akari (アカリ) illustrator persona definition — '線と光にこだわる絵師。網羅より一点突破' — used to flavor the closed gene pool for illustration generation.",
  primaryKeyPropertyApiName: "personaId",
  titlePropertyApiName: "personaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    personaId: str(),
    personaName: str(),
    personaTagline: str(),
    lineWeight: dbl(),
    lightWeight: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoGenJob = defineObject({
  apiName: "MurakumoGenJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An asynchronous illustration generation job submitted to the Murakumo fleet via cloud-murakumo.gen and queue-koto. Minutes-scale, lease/tick/budget loop driven.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    status: str(),
    submittedAt: ts(),
    completedAt: ts(),
    budgetTokens: int(),
    retryCount: int(),
    isLeased: bool(),
    poolId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIllustrationArtifact = defineObject({
  apiName: "IllustrationArtifact",
  displayName: "Illustration Artifact",
  pluralDisplayName: "Illustration Artifacts",
  description: "A generated illustration artifact produced by a Murakumo generation job, subject to persona-fit judging and governance.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    title: str(),
    promptText: str(),
    personaFitScore: dbl(),
    isPublished: bool(),
    generatedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "An append-only ledger entry recording a governance decision or event, following the sealed-intelligence ⊣ independent-governor ⊣ append-only-ledger containment pattern.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    decisionRationale: str(),
    recordedAt: ts(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetGovernor = defineObject({
  apiName: "AssetGovernor",
  displayName: "Asset Governor",
  pluralDisplayName: "Asset Governors",
  description: "The independent governor that oversees illustration generation jobs and artifacts, enforcing persona-fit and budget constraints via a durable outer loop.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    maxConcurrentJobs: int(),
    budgetCapTokens: int(),
    isActive: bool(),
    lastTickAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCosciGenePool = defineObject({
  apiName: "CosciGenePool",
  displayName: "Cosci Gene Pool",
  pluralDisplayName: "Cosci Gene Pools",
  description: "A closed gene pool of persona-flavored prompt seeds used by the illustration generation pipeline, curated from the Akari persona profile.",
  primaryKeyPropertyApiName: "poolId",
  titlePropertyApiName: "poolId",
  implementsInterfaces: interfaceMapping,
  properties: {
    poolId: str(),
    poolVersion: str(),
    seedCount: int(),
    isActive: bool(),
    frozenAt: ts(),
    personaId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPersonaFlavorsPool = defineLink({
  apiName: "personaFlavorsPool",
  one: {
    object: objAkariPersona,
    metadata: {
      apiName: "genePools",
      displayName: "genePools",
      pluralDisplayName: "genePools",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCosciGenePool,
    metadata: {
      apiName: "sourcePersona",
      displayName: "sourcePersona",
      pluralDisplayName: "sourcePersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "personaId",
});

export const linkPoolSeedsJob = defineLink({
  apiName: "poolSeedsJob",
  one: {
    object: objCosciGenePool,
    metadata: {
      apiName: "generationJobs",
      displayName: "generationJobs",
      pluralDisplayName: "generationJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGenJob,
    metadata: {
      apiName: "sourcePool",
      displayName: "sourcePool",
      pluralDisplayName: "sourcePool",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "poolId",
});

export const linkJobProducesArtifact = defineLink({
  apiName: "jobProducesArtifact",
  one: {
    object: objMurakumoGenJob,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIllustrationArtifact,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkGovernorOverseesJob = defineLink({
  apiName: "governorOverseesJob",
  one: {
    object: objAssetGovernor,
    metadata: {
      apiName: "overseenJobs",
      displayName: "overseenJobs",
      pluralDisplayName: "overseenJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoGenJob,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorRecordsEntry = defineLink({
  apiName: "governorRecordsEntry",
  one: {
    object: objAssetGovernor,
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
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoGenJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Job",
  description: "Submit a new illustration generation job to the Murakumo fleet using the active Cosci gene pool, allocating budget tokens and acquiring a lease.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJudgePersonaFit = defineCreateObjectAction({
  objectType: objIllustrationArtifact,
  apiName: "judge-persona-fit",
  displayName: "Judge Persona Fit",
  description: "Run the persona-fit judge against a generated illustration artifact, scoring it against the Akari persona profile and recording the result.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    title: reqStr(),
    promptText: reqStr(),
    personaFitScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveArtifact = defineCreateObjectAction({
  objectType: objIllustrationArtifact,
  apiName: "approve-artifact",
  displayName: "Approve Artifact",
  description: "Approve a judged illustration artifact for publication, appending an approval entry to the governance ledger.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    title: reqStr(),
    promptText: reqStr(),
    personaFitScore: reqDbl(),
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
  description: "Execute one tick of the durable outer loop: check job leases, enforce budget caps, and advance the governor state.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    maxConcurrentJobs: reqInt(),
    budgetCapTokens: reqInt(),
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
  displayName: "Freeze Gene Pool",
  description: "Freeze the current version of the Cosci gene pool, preventing further seed mutations and incrementing the version.",
  status: "active",
  parameterConfiguration: {
    poolId: reqStr(),
    poolVersion: reqStr(),
    seedCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
