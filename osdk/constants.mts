export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8157" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.laundryplantschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8157" as const;
export const ONTOLOGY_DISPLAY_NAME = "Laundry Plant Scheduling & Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 8157 (Laundry Machine Operators) covering plant scheduling, crew task management, supply coordination, and governor-gated decision workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/laundry-plant-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LaundryPlantSchedule": "scheduleId",
  "LaundryCrewMember": "crewMemberId",
  "SupplyCoordinationRecord": "supplyRecordId",
  "LaundryBatchTask": "batchTaskId",
  "GovernorDecisionLog": "decisionLogId",
  "PhysaiMeasurement": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "create-plant-schedule": {
    "objectType": "LaundryPlantSchedule",
    "primaryKey": "scheduleId"
  },
  "assign-crew-to-schedule": {
    "objectType": "LaundryPlantSchedule",
    "primaryKey": "scheduleId"
  },
  "complete-batch-task": {
    "objectType": "LaundryBatchTask",
    "primaryKey": "batchTaskId"
  },
  "record-supply-delivery": {
    "objectType": "SupplyCoordinationRecord",
    "primaryKey": "supplyRecordId"
  },
  "log-governor-decision": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "decisionLogId"
  },
  "ingest-physai-measurement": {
    "objectType": "PhysaiMeasurement",
    "primaryKey": "measurementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
