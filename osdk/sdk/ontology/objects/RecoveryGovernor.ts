import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DispositionProposal } from './DispositionProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RecoveryGovernor {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorActive'
    | 'governorPolicyVersion'
    | 'hazardThreshold'
    | 'lastPolicyUpdate'
    | 'maxConcurrentDevices'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedProposals: DispositionProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorActive'
     */
    readonly governorActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorPolicyVersion'
     */
    readonly governorPolicyVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HazardThreshold'
     */
    readonly hazardThreshold: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPolicyUpdate'
     */
    readonly lastPolicyUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxConcurrentDevices'
     */
    readonly maxConcurrentDevices: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecoveryGovernor, RecoveryGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveryGovernor.Props = keyof RecoveryGovernor.Props,
  > = $Osdk.Instance<RecoveryGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveryGovernor.Props = keyof RecoveryGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecoveryGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecoveryGovernor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecoveryGovernor.ObjectSet;
    props: RecoveryGovernor.Props;
    linksType: RecoveryGovernor.Links;
    strictProps: RecoveryGovernor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RecoveryGovernor';
    description: 'The governor-gated actor that enforces policy constraints on device triage, data-wipe scheduling, and disposition proposals.';
    displayName: 'IT Asset Recovery Governor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governedProposals: $ObjectMetadata.Link<DispositionProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorActive'
       */
      governorActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorPolicyVersion'
       */
      governorPolicyVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazardThreshold'
       */
      hazardThreshold: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPolicyUpdate'
       */
      lastPolicyUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxConcurrentDevices'
       */
      maxConcurrentDevices: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecoveryGovernor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecoveryGovernor = {
  type: 'object',
  apiName: 'RecoveryGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecoveryGovernor',
  },
} satisfies RecoveryGovernor & { internalDoNotUseMetadata: { rid: string } } as RecoveryGovernor;
