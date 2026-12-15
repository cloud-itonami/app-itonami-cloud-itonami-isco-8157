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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8157 under ADR-2608130100 and ADR-0093.",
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

export const objLaundryPlantSchedule = defineObject({
  apiName: "LaundryPlantSchedule",
  displayName: "Laundry Plant Schedule",
  pluralDisplayName: "Laundry Plant Schedules",
  description: "A time-bound scheduling plan for a laundry plant covering machine allocation, crew assignment, and throughput targets.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    plantName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    throughputTarget: int(),
    isActive: bool(),
    supplyRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaundryCrewMember = defineObject({
  apiName: "LaundryCrewMember",
  displayName: "Laundry Crew Member",
  pluralDisplayName: "Laundry Crew Members",
  description: "An individual operator (ISCO-08 8157) assigned to a laundry plant, holding identity and qualification records.",
  primaryKeyPropertyApiName: "crewMemberId",
  titlePropertyApiName: "crewMemberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewMemberId: str(),
    operatorName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    hireDate: ts(),
    activeStatus: bool(),
    scheduleId: str(),
    batchTaskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationRecord = defineObject({
  apiName: "SupplyCoordinationRecord",
  displayName: "Supply Coordination Record",
  pluralDisplayName: "Supply Coordination Records",
  description: "A record tracking supply chain coordination for laundry plant consumables including detergent, fabric softener, and packaging materials.",
  primaryKeyPropertyApiName: "supplyRecordId",
  titlePropertyApiName: "supplyRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyRecordId: str(),
    materialType: str(),
    quantityOrdered: int(),
    quantityReceived: int(),
    orderDate: ts(),
    deliveryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLaundryBatchTask = defineObject({
  apiName: "LaundryBatchTask",
  displayName: "Laundry Batch Task",
  pluralDisplayName: "Laundry Batch Tasks",
  description: "A discrete laundry processing task assigned to a machine and crew, tracking wash cycle parameters and completion status.",
  primaryKeyPropertyApiName: "batchTaskId",
  titlePropertyApiName: "batchTaskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchTaskId: str(),
    machineId: str(),
    washCycleType: str(),
    estimatedDuration: int(),
    isCompleted: bool(),
    startedAt: ts(),
    scheduleId: str(),
    decisionLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionLog = defineObject({
  apiName: "GovernorDecisionLog",
  displayName: "Governor Decision Log",
  pluralDisplayName: "Governor Decision Logs",
  description: "An immutable audit record of governor-gated decisions in the laundry coordination actor pipeline, capturing approve, escalate, or hold outcomes.",
  primaryKeyPropertyApiName: "decisionLogId",
  titlePropertyApiName: "decisionLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionLogId: str(),
    decisionOutcome: str(),
    isHardHold: bool(),
    decidedAt: ts(),
    decisionRationale: str(),
    escalationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysaiMeasurement = defineObject({
  apiName: "PhysaiMeasurement",
  displayName: "Physai Measurement",
  pluralDisplayName: "Physai Measurements",
  description: "A physical-AI sensor measurement from the laundry plant environment, used by the governor to validate operational parameters.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    isWithinThreshold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScheduleAssignedCrew = defineLink({
  apiName: "scheduleAssignedCrew",
  one: {
    object: objLaundryPlantSchedule,
    metadata: {
      apiName: "crewMembers",
      displayName: "crewMembers",
      pluralDisplayName: "crewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryCrewMember,
    metadata: {
      apiName: "assignedSchedules",
      displayName: "assignedSchedules",
      pluralDisplayName: "assignedSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkScheduleContainsBatch = defineLink({
  apiName: "scheduleContainsBatch",
  one: {
    object: objLaundryPlantSchedule,
    metadata: {
      apiName: "batchTasks",
      displayName: "batchTasks",
      pluralDisplayName: "batchTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryBatchTask,
    metadata: {
      apiName: "parentSchedule",
      displayName: "parentSchedule",
      pluralDisplayName: "parentSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkBatchTaskAssignedToCrew = defineLink({
  apiName: "batchTaskAssignedToCrew",
  one: {
    object: objLaundryBatchTask,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryCrewMember,
    metadata: {
      apiName: "ownedBatchTasks",
      displayName: "ownedBatchTasks",
      pluralDisplayName: "ownedBatchTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchTaskId",
});

export const linkSupplyRecordForSchedule = defineLink({
  apiName: "supplyRecordForSchedule",
  one: {
    object: objSupplyCoordinationRecord,
    metadata: {
      apiName: "relatedSchedules",
      displayName: "relatedSchedules",
      pluralDisplayName: "relatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryPlantSchedule,
    metadata: {
      apiName: "parentSupplyRecord",
      displayName: "parentSupplyRecord",
      pluralDisplayName: "parentSupplyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "supplyRecordId",
});

export const linkGovernorDecisionForBatch = defineLink({
  apiName: "governorDecisionForBatch",
  one: {
    object: objGovernorDecisionLog,
    metadata: {
      apiName: "governedBatchTasks",
      displayName: "governedBatchTasks",
      pluralDisplayName: "governedBatchTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLaundryBatchTask,
    metadata: {
      apiName: "parentDecisionLog",
      displayName: "parentDecisionLog",
      pluralDisplayName: "parentDecisionLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionLogId",
});

export const actionCreatePlantSchedule = defineCreateObjectAction({
  objectType: objLaundryPlantSchedule,
  apiName: "create-plant-schedule",
  displayName: "Create Plant Schedule",
  description: "Creates a new laundry plant schedule with shift parameters and throughput targets.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    plantName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToSchedule = defineCreateObjectAction({
  objectType: objLaundryPlantSchedule,
  apiName: "assign-crew-to-schedule",
  displayName: "Assign Crew to Schedule",
  description: "Assigns one or more laundry crew members to an active plant schedule.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    plantName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteBatchTask = defineCreateObjectAction({
  objectType: objLaundryBatchTask,
  apiName: "complete-batch-task",
  displayName: "Complete Batch Task",
  description: "Marks a laundry batch task as completed and records the finish timestamp.",
  status: "active",
  parameterConfiguration: {
    batchTaskId: reqStr(),
    machineId: reqStr(),
    washCycleType: reqStr(),
    estimatedDuration: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSupplyDelivery = defineCreateObjectAction({
  objectType: objSupplyCoordinationRecord,
  apiName: "record-supply-delivery",
  displayName: "Record Supply Delivery",
  description: "Records the actual delivery of a supply order against a coordination record.",
  status: "active",
  parameterConfiguration: {
    supplyRecordId: reqStr(),
    materialType: reqStr(),
    quantityOrdered: reqInt(),
    quantityReceived: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "log-governor-decision",
  displayName: "Log Governor Decision",
  description: "Appends an immutable governor decision entry to the audit log for a batch task.",
  status: "active",
  parameterConfiguration: {
    decisionLogId: reqStr(),
    decisionOutcome: reqStr(),
    isHardHold: reqBool(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestPhysaiMeasurement = defineCreateObjectAction({
  objectType: objPhysaiMeasurement,
  apiName: "ingest-physai-measurement",
  displayName: "Ingest Physai Measurement",
  description: "Ingests a new physical-AI sensor measurement and validates it against operational thresholds.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    sensorType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
