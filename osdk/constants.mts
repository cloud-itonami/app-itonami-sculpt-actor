export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sculpt-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sculptactorgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSculptActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sculpt Actor Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the gftd-sculpt-actor 3D model generation loop, covering persona-driven sculpting, tournament judging, Murakumo job lifecycle, asset governance, and append-only ledger tracking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "sculptActorGovernanceToRepositoryAnchor",
    "fromObject": "SculptPersona",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "sculptActorGovernanceToCanonicalParent",
    "fromObject": "SculptPersona",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/sculpt-actor-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SculptPersona": "entityId",
  "SculptCandidate": "entityId",
  "TournamentRound": "entityId",
  "MurakumoJob": "entityId",
  "AssetGovernor": "entityId",
  "LedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-murakumo-job": {
    "objectType": "MurakumoJob",
    "primaryKey": "entityId"
  },
  "judge-candidate": {
    "objectType": "SculptCandidate",
    "primaryKey": "entityId"
  },
  "publish-asset": {
    "objectType": "SculptCandidate",
    "primaryKey": "entityId"
  },
  "advance-governor-tick": {
    "objectType": "AssetGovernor",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
