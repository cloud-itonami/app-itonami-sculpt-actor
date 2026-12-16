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

export const objSculptPersona = defineObject({
  apiName: "SculptPersona",
  displayName: "Sculpt Persona",
  pluralDisplayName: "Sculpt Personas",
  description: "The sculptor persona (トウマ / Tōma) that drives generation style, quality bar, and optimization priorities for 3D model output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    personaKanji: str(),
    sculptingPriority: str(),
    qualityThreshold: dbl(),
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

export const objSculptCandidate = defineObject({
  apiName: "SculptCandidate",
  displayName: "Sculpt Candidate",
  pluralDisplayName: "Sculpt Candidates",
  description: "A generated 3D model candidate produced by the sculpt loop, pending tournament judging and governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateLabel: str(),
    generationSeed: int(),
    polygonCount: int(),
    qualityScore: dbl(),
    isPublished: bool(),
    submittedAt: ts(),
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

export const objTournamentRound = defineObject({
  apiName: "TournamentRound",
  displayName: "Tournament Round",
  pluralDisplayName: "Tournament Rounds",
  description: "A single round of the co-scientist tournament where multiple sculpt candidates are judged against each other.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundNumber: int(),
    judgeModelId: str(),
    candidateCount: int(),
    eliminationRate: dbl(),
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

export const objMurakumoJob = defineObject({
  apiName: "MurakumoJob",
  displayName: "Murakumo Job",
  pluralDisplayName: "Murakumo Jobs",
  description: "An asynchronous 3D model generation job submitted to the Murakumo compute backend, tracked through its full lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobLabel: str(),
    jobStatus: str(),
    computeTier: str(),
    estimatedDurationMs: int(),
    submittedAt: ts(),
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

export const objAssetGovernor = defineObject({
  apiName: "AssetGovernor",
  displayName: "Asset Governor",
  pluralDisplayName: "Asset Governors",
  description: "The independent governance layer that enforces admission, validation, and publication rules on sculpted assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorMode: str(),
    admissionPolicy: str(),
    tickCount: int(),
    budgetRemaining: dbl(),
    isLocked: bool(),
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

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only ledger record capturing a governance or generation event for full auditability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventDigest: str(),
    actorIdentity: str(),
    payloadSizeBytes: int(),
    isImmutable: bool(),
    recordedAt: ts(),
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

export const linkCandidateBelongsToPersona = defineLink({
  apiName: "candidateBelongsToPersona",
  one: {
    object: objSculptCandidate,
    metadata: {
      apiName: "parentPersona",
      displayName: "parentPersona",
      pluralDisplayName: "parentPersona",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptPersona,
    metadata: {
      apiName: "childCandidates",
      displayName: "childCandidates",
      pluralDisplayName: "childCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateEnteredRound = defineLink({
  apiName: "candidateEnteredRound",
  one: {
    object: objSculptCandidate,
    metadata: {
      apiName: "parentRound",
      displayName: "parentRound",
      pluralDisplayName: "parentRound",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTournamentRound,
    metadata: {
      apiName: "childCandidates",
      displayName: "childCandidates",
      pluralDisplayName: "childCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoJobProducedCandidate = defineLink({
  apiName: "murakumoJobProducedCandidate",
  one: {
    object: objMurakumoJob,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptCandidate,
    metadata: {
      apiName: "childCandidates",
      displayName: "childCandidates",
      pluralDisplayName: "childCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesCandidate = defineLink({
  apiName: "governorOverseesCandidate",
  one: {
    object: objAssetGovernor,
    metadata: {
      apiName: "parentGovernor",
      displayName: "parentGovernor",
      pluralDisplayName: "parentGovernor",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptCandidate,
    metadata: {
      apiName: "childCandidatesRef4",
      displayName: "childCandidatesRef4",
      pluralDisplayName: "childCandidatesRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryRecordsEvent = defineLink({
  apiName: "ledgerEntryRecordsEvent",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "parentCandidate",
      displayName: "parentCandidate",
      pluralDisplayName: "parentCandidate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptCandidate,
    metadata: {
      apiName: "childEntries",
      displayName: "childEntries",
      pluralDisplayName: "childEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sculptActorGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sculptActorGovernanceGovernedRecords",
      displayName: "sculptActorGovernanceGovernedRecords",
      pluralDisplayName: "sculptActorGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptPersona,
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
  apiName: "sculptActorGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sculptActorGovernanceDomainItems",
      displayName: "sculptActorGovernanceDomainItems",
      pluralDisplayName: "sculptActorGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSculptPersona,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitMurakumoJob = defineCreateObjectAction({
  objectType: objMurakumoJob,
  apiName: "submit-murakumo-job",
  displayName: "Submit Murakumo Job",
  description: "Submit a new 3D model generation job to the Murakumo compute backend with the specified persona and parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobLabel: reqStr(),
    jobStatus: reqStr(),
    computeTier: reqStr(),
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
  displayName: "Judge Candidate",
  description: "Record a judge evaluation for a sculpt candidate within the current tournament round, updating its quality score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateLabel: reqStr(),
    generationSeed: reqInt(),
    polygonCount: reqInt(),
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
  description: "Promote a judged sculpt candidate to published status after passing all governance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateLabel: reqStr(),
    generationSeed: reqInt(),
    polygonCount: reqInt(),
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
  description: "Increment the governor tick counter and re-evaluate admission and budget constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorMode: reqStr(),
    admissionPolicy: reqStr(),
    tickCount: reqInt(),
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
  description: "Append a new immutable event record to the append-only governance ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventDigest: reqStr(),
    actorIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
