export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sculpt-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sculpt-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sculptactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSculptActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sculpt Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the gftd-sculpt-actor free 3D model generation loop actor, covering persona governance, co-scientist tournament judging, murakumo fleet job lifecycle, and append-only ledger tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sculpt-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SculptPersona": "entityId",
  "MurakumoJob": "entityId",
  "SculptCandidate": "entityId",
  "TournamentRound": "entityId",
  "LedgerEntry": "entityId",
  "AssetGovernor": "entityId"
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
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "advance-governor-tick": {
    "objectType": "AssetGovernor",
    "primaryKey": "entityId"
  },
  "publish-asset": {
    "objectType": "SculptCandidate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
