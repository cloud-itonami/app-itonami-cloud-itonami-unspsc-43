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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-unspsc-43 under ADR-2608130100 and ADR-0093.",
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

export const objIntakeDevice = defineObject({
  apiName: "IntakeDevice",
  displayName: "Intake Device",
  pluralDisplayName: "Intake Devices",
  description: "An electronic device received at the ITAD facility for triage, data-wipe, and disposition processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceSerial: str(),
    deviceModel: str(),
    deviceCategory: str(),
    intakeTimestamp: ts(),
    hazardFlagged: bool(),
    chainOfCustodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageAssessment = defineObject({
  apiName: "TriageAssessment",
  displayName: "Triage Assessment",
  pluralDisplayName: "Triage Assessments",
  description: "A triage advisor evaluation of an intake device covering functional status, data sensitivity, and refurbishment viability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentTimestamp: ts(),
    functionalStatus: str(),
    dataSensitivityLevel: str(),
    refurbishViabilityScore: dbl(),
    triageAdvisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataWipeRecord = defineObject({
  apiName: "DataWipeRecord",
  displayName: "Data Wipe Record",
  pluralDisplayName: "Data Wipe Records",
  description: "An auditable record of a data-destruction operation performed on an intake device, including verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wipeMethod: str(),
    wipeTimestamp: ts(),
    verificationTimestamp: ts(),
    verificationPassed: bool(),
    auditLedgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispositionProposal = defineObject({
  apiName: "DispositionProposal",
  displayName: "Disposition Proposal",
  pluralDisplayName: "Disposition Proposals",
  description: "A proposed disposition outcome for an intake device: resell, refurbish, or certified-recycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedOutcome: str(),
    proposalTimestamp: ts(),
    governorApprovalStatus: str(),
    estimatedRecoveryValue: dbl(),
    socialImpactScore: dbl(),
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
  description: "An immutable append-only entry in the chain-of-custody audit ledger recording a governed operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    entryTimestamp: ts(),
    actorId: str(),
    governorGatePassed: bool(),
    ledgerHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryGovernor = defineObject({
  apiName: "RecoveryGovernor",
  displayName: "IT Asset Recovery Governor",
  pluralDisplayName: "IT Asset Recovery Governors",
  description: "The governor-gated actor that enforces policy constraints on device triage, data-wipe scheduling, and disposition proposals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorPolicyVersion: str(),
    maxConcurrentDevices: int(),
    hazardThreshold: dbl(),
    lastPolicyUpdate: ts(),
    governorActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHasTriageAssessment = defineLink({
  apiName: "deviceHasTriageAssessment",
  one: {
    object: objIntakeDevice,
    metadata: {
      apiName: "triageAssessments",
      displayName: "triageAssessments",
      pluralDisplayName: "triageAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageAssessment,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceHasDataWipeRecord = defineLink({
  apiName: "deviceHasDataWipeRecord",
  one: {
    object: objIntakeDevice,
    metadata: {
      apiName: "dataWipeRecords",
      displayName: "dataWipeRecords",
      pluralDisplayName: "dataWipeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataWipeRecord,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeviceHasDispositionProposal = defineLink({
  apiName: "deviceHasDispositionProposal",
  one: {
    object: objIntakeDevice,
    metadata: {
      apiName: "dispositionProposals",
      displayName: "dispositionProposals",
      pluralDisplayName: "dispositionProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispositionProposal,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationLoggedInAuditLedger = defineLink({
  apiName: "operationLoggedInAuditLedger",
  one: {
    object: objIntakeDevice,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGovernsDisposition = defineLink({
  apiName: "governorGovernsDisposition",
  one: {
    object: objRecoveryGovernor,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispositionProposal,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogDeviceIntake = defineCreateObjectAction({
  objectType: objIntakeDevice,
  apiName: "log-device-intake",
  displayName: "Log Device Intake",
  description: "Records a new electronic device received at the ITAD facility, initiating chain-of-custody tracking and appending an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceSerial: reqStr(),
    deviceModel: reqStr(),
    deviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleDataWipe = defineCreateObjectAction({
  objectType: objDataWipeRecord,
  apiName: "schedule-data-wipe",
  displayName: "Schedule Data Wipe",
  description: "Schedules a data-destruction operation against an intake device based on triage assessment results and governor policy constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wipeMethod: reqStr(),
    wipeTimestamp: reqTs(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagHazardConcern = defineCreateObjectAction({
  objectType: objIntakeDevice,
  apiName: "flag-hazard-concern",
  displayName: "Flag Hazard Concern",
  description: "Flags a device for battery-hazard or unverified-sensitive-data review, blocking further disposition until resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceSerial: reqStr(),
    deviceModel: reqStr(),
    deviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeDisposition = defineCreateObjectAction({
  objectType: objDispositionProposal,
  apiName: "propose-disposition",
  displayName: "Propose Disposition",
  description: "Generates a disposition proposal (resell, refurbish, or certified-recycle) for a device, subject to governor approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedOutcome: reqStr(),
    proposalTimestamp: reqTs(),
    governorApprovalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDisposition = defineCreateObjectAction({
  objectType: objDispositionProposal,
  apiName: "approve-governor-disposition",
  displayName: "Approve Governor Disposition",
  description: "Approves or rejects a disposition proposal through the IT Asset Recovery Governor gate, recording the decision in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedOutcome: reqStr(),
    proposalTimestamp: reqTs(),
    governorApprovalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
