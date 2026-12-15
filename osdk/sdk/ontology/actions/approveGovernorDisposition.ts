import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorDisposition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedRecoveryValue: {
      displayName: 'EstimatedRecoveryValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governorApprovalStatus: {
      displayName: 'GovernorApprovalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalTimestamp: {
      displayName: 'ProposalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedOutcome: {
      displayName: 'ProposedOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    socialImpactScore: {
      displayName: 'SocialImpactScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
  };

  /**
   * Approves or rejects a disposition proposal through the IT Asset Recovery Governor gate, recording the decision in the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedRecoveryValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedOutcome: ActionParam.PrimitiveType<'string'>;

    readonly socialImpactScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves or rejects a disposition proposal through the IT Asset Recovery Governor gate, recording the decision in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorDisposition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorDisposition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves or rejects a disposition proposal through the IT Asset Recovery Governor gate, recording the decision in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedRecoveryValue]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorApprovalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} proposalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} proposedOutcome
 * @param {ActionParam.PrimitiveType<"double">} [socialImpactScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorDisposition extends ActionDefinition<approveGovernorDisposition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorDisposition';
    description: 'Approves or rejects a disposition proposal through the IT Asset Recovery Governor gate, recording the decision in the audit ledger.';
    displayName: 'Approve Governor Disposition';
    modifiedEntities: {
      DispositionProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorDisposition.ParamsDefinition;
    rid: 'ri.action.approve-governor-disposition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-disposition';

    signatures: approveGovernorDisposition.Signatures;
  };
  apiName: 'approveGovernorDisposition';
  type: 'action';
  unsanitizedApiName: 'approve-governor-disposition';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorDisposition: approveGovernorDisposition = {
  apiName: 'approveGovernorDisposition',
  type: 'action',
  unsanitizedApiName: 'approve-governor-disposition',
  osdkMetadata: $osdkMetadata,
};
