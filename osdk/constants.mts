export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0163" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-016-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.postharvestcropactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0163" as const;
export const ONTOLOGY_DISPLAY_NAME = "Post-Harvest Crop Activities Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of post-harvest crop-processing facility operations covering crop-lot intake, cleaning, sorting, drying, cold-storage, packing, and shipment logistics u" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/post-harvest-crop-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CropLot": "entityId",
  "ProcessingBatch": "entityId",
  "FacilityEquipment": "entityId",
  "QualityConcern": "entityId",
  "ShipmentOrder": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-crop-lot-intake": {
    "objectType": "CropLot",
    "primaryKey": "entityId"
  },
  "escalate-quality-concern": {
    "objectType": "QualityConcern",
    "primaryKey": "entityId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "FacilityEquipment",
    "primaryKey": "entityId"
  },
  "approve-shipment-dispatch": {
    "objectType": "ShipmentOrder",
    "primaryKey": "entityId"
  },
  "complete-processing-batch": {
    "objectType": "ProcessingBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
