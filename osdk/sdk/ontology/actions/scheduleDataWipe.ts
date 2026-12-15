import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleDataWipe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntryId: {
      displayName: 'AuditLedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationPassed: {
      displayName: 'VerificationPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    wipeMethod: {
      displayName: 'WipeMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wipeTimestamp: {
      displayName: 'WipeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Schedules a data-destruction operation against an intake device based on triage assessment results and governor policy constraints.
   */
  export interface Params {
    readonly auditLedgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly verificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly wipeMethod: ActionParam.PrimitiveType<'string'>;

    readonly wipeTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a data-destruction operation against an intake device based on triage assessment results and governor policy constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleDataWipe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleDataWipe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a data-destruction operation against an intake device based on triage assessment results and governor policy constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verificationPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} wipeMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} wipeTimestamp
 */
export interface scheduleDataWipe extends ActionDefinition<scheduleDataWipe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleDataWipe';
    description: 'Schedules a data-destruction operation against an intake device based on triage assessment results and governor policy constraints.';
    displayName: 'Schedule Data Wipe';
    modifiedEntities: {
      DataWipeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleDataWipe.ParamsDefinition;
    rid: 'ri.action.schedule-data-wipe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-data-wipe';

    signatures: scheduleDataWipe.Signatures;
  };
  apiName: 'scheduleDataWipe';
  type: 'action';
  unsanitizedApiName: 'schedule-data-wipe';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleDataWipe: scheduleDataWipe = {
  apiName: 'scheduleDataWipe',
  type: 'action',
  unsanitizedApiName: 'schedule-data-wipe',
  osdkMetadata: $osdkMetadata,
};
