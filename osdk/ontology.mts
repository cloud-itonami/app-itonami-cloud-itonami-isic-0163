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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0163 under ADR-2608130100 and ADR-0093.",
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

export const objCropLot = defineObject({
  apiName: "CropLot",
  displayName: "Crop Lot",
  pluralDisplayName: "Crop Lots",
  description: "A single batch of harvested agricultural product entering the post-harvest processing pipeline, tracked from intake through shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cropType: str(),
    originFieldId: str(),
    intakeWeightKg: dbl(),
    moisturePercent: dbl(),
    intakeTimestamp: ts(),
    currentPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingBatch = defineObject({
  apiName: "ProcessingBatch",
  displayName: "Processing Batch",
  pluralDisplayName: "Processing Batchs",
  description: "A logged record of processing parameters and evidence for a crop lot undergoing facility operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchNumber: str(),
    processingPhase: str(),
    equipmentId: str(),
    operatorStaffId: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityEquipment = defineObject({
  apiName: "FacilityEquipment",
  displayName: "Facility Equipment",
  pluralDisplayName: "Facility Equipments",
  description: "A piece of post-harvest processing equipment (dryer, cleaner, grader, packing line) tracked for maintenance scheduling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    facilityZone: str(),
    lastMaintenanceDate: ts(),
    nextScheduledMaintenance: ts(),
    operationalStatus: str(),
    calibrationValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcern = defineObject({
  apiName: "QualityConcern",
  displayName: "Quality Concern",
  pluralDisplayName: "Quality Concerns",
  description: "An escalated quality issue such as excess defect rate, pest infestation, or pesticide-residue exceedance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    affectedLotCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "A shipment logistics record for processed crops destined for the primary market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationMarket: str(),
    totalWeightKg: dbl(),
    carrierName: str(),
    dispatchedAt: ts(),
    deliveredAt: ts(),
    coldChainRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of governance decisions, actions, and state transitions in the post-harvest coordination pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    governorApproved: bool(),
    governanceReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCropLotHasProcessingBatch = defineLink({
  apiName: "cropLotHasProcessingBatch",
  one: {
    object: objCropLot,
    metadata: {
      apiName: "processingBatches",
      displayName: "processingBatches",
      pluralDisplayName: "processingBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingBatch,
    metadata: {
      apiName: "parentCropLot",
      displayName: "parentCropLot",
      pluralDisplayName: "parentCropLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessingBatchUsesEquipment = defineLink({
  apiName: "processingBatchUsesEquipment",
  one: {
    object: objProcessingBatch,
    metadata: {
      apiName: "usedEquipment",
      displayName: "usedEquipment",
      pluralDisplayName: "usedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityEquipment,
    metadata: {
      apiName: "associatedBatches",
      displayName: "associatedBatches",
      pluralDisplayName: "associatedBatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropLotHasQualityConcern = defineLink({
  apiName: "cropLotHasQualityConcern",
  one: {
    object: objCropLot,
    metadata: {
      apiName: "qualityConcerns",
      displayName: "qualityConcerns",
      pluralDisplayName: "qualityConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityConcern,
    metadata: {
      apiName: "affectedCropLot",
      displayName: "affectedCropLot",
      pluralDisplayName: "affectedCropLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropLotHasShipmentOrder = defineLink({
  apiName: "cropLotHasShipmentOrder",
  one: {
    object: objCropLot,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "sourceCropLot",
      displayName: "sourceCropLot",
      pluralDisplayName: "sourceCropLot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryReferencesEntity = defineLink({
  apiName: "auditLedgerEntryReferencesEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedCropLot",
      displayName: "referencedCropLot",
      pluralDisplayName: "referencedCropLot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropLot,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCropLotIntake = defineCreateObjectAction({
  objectType: objCropLot,
  apiName: "register-crop-lot-intake",
  displayName: "Register Crop Lot Intake",
  description: "Registers a new crop lot at facility intake, validating moisture content and assigning a processing phase. Governor enforces batch-registration gate before acceptance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cropType: reqStr(),
    originFieldId: reqStr(),
    intakeWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcern,
  apiName: "escalate-quality-concern",
  displayName: "Escalate Quality Concern",
  description: "Creates a quality concern record when defect rate, pest infestation, or pesticide-residue exceedance is detected. Triggers Governor hard-gate review for unresolved quality flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objFacilityEquipment,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Schedules or updates maintenance for a piece of facility equipment. Does not control equipment operation — scheduling only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    facilityZone: reqStr(),
    lastMaintenanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveShipmentDispatch = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "approve-shipment-dispatch",
  displayName: "Approve Shipment Dispatch",
  description: "Approves a shipment order for dispatch to the primary market. Governor validates cold-chain requirements and quality clearance before approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationMarket: reqStr(),
    totalWeightKg: reqDbl(),
    carrierName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProcessingBatch = defineCreateObjectAction({
  objectType: objProcessingBatch,
  apiName: "complete-processing-batch",
  displayName: "Complete Processing Batch",
  description: "Marks a processing batch as completed, recording final defect rate and evidence checklist status. Governor enforces moisture-defect and foreign-matter hard gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchNumber: reqStr(),
    processingPhase: reqStr(),
    equipmentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
