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
  description: "Common governed interface for cloud-itonami/app-itonami-sculpt-actor under ADR-2608130100 and ADR-0093.",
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

export const objSculptPersona = defineObject({
  apiName: "SculptPersona",
  displayName: "Sculptor Persona",
  pluralDisplayName: "Sculptor Personas",
  description: "The persona definition for Tōma (トウマ), the sculptor actor — governs generation style, polygon budget, and aesthetic constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaRole: str(),
    maxPolyCount: int(),
    optimizationPriority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoJob = defineObject({
  apiName: "MurakumoJob",
  displayName: "Murakumo Generation Job",
  pluralDisplayName: "Murakumo Generation Jobs",
  description: "An asynchronous 3D model generation job submitted to the murakumo fleet for processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    promptSeed: str(),
    genePoolId: str(),
    status: str(),
    submittedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSculptCandidate = defineObject({
  apiName: "SculptCandidate",
  displayName: "Sculpt Candidate",
  pluralDisplayName: "Sculpt Candidates",
  description: "A candidate 3D model produced by a murakumo job, eligible for co-scientist tournament judging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceJobId: str(),
    meshFormat: str(),
    polygonCount: int(),
    vertexCount: int(),
    isGameReady: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTournamentRound = defineObject({
  apiName: "TournamentRound",
  displayName: "Tournament Round",
  pluralDisplayName: "Tournament Rounds",
  description: "A single round in the co-scientist tournament where candidates are judged by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundNumber: int(),
    judgeModelId: str(),
    startedAt: ts(),
    finishedAt: ts(),
    eliminatedCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger record capturing a state transition or event in the sculpt pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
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
  description: "The independent governor that enforces containment boundaries between sealed intelligence and the outer loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorState: str(),
    budgetRemaining: dbl(),
    maxConcurrentJobs: int(),
    lastTickAt: ts(),
    isLeaseActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedCandidates = defineLink({
  apiName: "producedCandidates",
  one: {
    object: objMurakumoJob,
    metadata: {
      apiName: "producedCandidates",
      displayName: "producedCandidates",
      pluralDisplayName: "producedCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptCandidate,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJudgedInRound = defineLink({
  apiName: "judgedInRound",
  one: {
    object: objSculptCandidate,
    metadata: {
      apiName: "judgedInRounds",
      displayName: "judgedInRounds",
      pluralDisplayName: "judgedInRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTournamentRound,
    metadata: {
      apiName: "roundCandidates",
      displayName: "roundCandidates",
      pluralDisplayName: "roundCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedJobs = defineLink({
  apiName: "governedJobs",
  one: {
    object: objAssetGovernor,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoJob,
    metadata: {
      apiName: "governingActor",
      displayName: "governingActor",
      pluralDisplayName: "governingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedEvents = defineLink({
  apiName: "loggedEvents",
  one: {
    object: objMurakumoJob,
    metadata: {
      apiName: "loggedEvents",
      displayName: "loggedEvents",
      pluralDisplayName: "loggedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "sourceJob",
      displayName: "sourceJob",
      pluralDisplayName: "sourceJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersonaConstrains = defineLink({
  apiName: "personaConstrains",
  one: {
    object: objSculptPersona,
    metadata: {
      apiName: "constrainedCandidates",
      displayName: "constrainedCandidates",
      pluralDisplayName: "constrainedCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptCandidate,
    metadata: {
      apiName: "governingPersona",
      displayName: "governingPersona",
      pluralDisplayName: "governingPersona",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Job",
  description: "Submit a new 3D model generation job to the murakumo fleet using the closed gene pool and persona constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    promptSeed: reqStr(),
    genePoolId: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJudgeCandidate = defineCreateObjectAction({
  objectType: objSculptCandidate,
  apiName: "judge-candidate",
  displayName: "Judge Sculpt Candidate",
  description: "Evaluate a sculpt candidate through the co-scientist tournament judge, assigning a fitness score and determining advancement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceJobId: reqStr(),
    meshFormat: reqStr(),
    polygonCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Append an immutable event record to the append-only ledger for audit and replay purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorTick = defineCreateObjectAction({
  objectType: objAssetGovernor,
  apiName: "advance-governor-tick",
  displayName: "Advance Governor Tick",
  description: "Execute one tick of the durable outer loop, checking budget, lease status, and job completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorState: reqStr(),
    budgetRemaining: reqDbl(),
    maxConcurrentJobs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAsset = defineCreateObjectAction({
  objectType: objSculptCandidate,
  apiName: "publish-asset",
  displayName: "Publish Asset",
  description: "Mark a winning sculpt candidate as published and ready for downstream pipeline consumption (rig, avatar, etc.).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceJobId: reqStr(),
    meshFormat: reqStr(),
    polygonCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
