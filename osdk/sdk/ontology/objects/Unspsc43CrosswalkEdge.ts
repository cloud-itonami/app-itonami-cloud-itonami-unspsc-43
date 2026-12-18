import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Unspsc43ConceptNode } from './Unspsc43ConceptNode.js';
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

export namespace Unspsc43CrosswalkEdge {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'conceptNodeId'
    | 'createdAt'
    | 'crosswalkEdgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'mappingRelation'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'targetConceptCode'
    | 'targetSchemeCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceConcept: $SingleLinkAccessor<Unspsc43ConceptNode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrosswalkEdgeId'
     */
    readonly crosswalkEdgeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'MappingRelation'
     */
    readonly mappingRelation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetConceptCode'
     */
    readonly targetConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSchemeCode'
     */
    readonly targetSchemeCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Unspsc43CrosswalkEdge, Unspsc43CrosswalkEdge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Unspsc43CrosswalkEdge.Props = keyof Unspsc43CrosswalkEdge.Props,
  > = $Osdk.Instance<Unspsc43CrosswalkEdge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Unspsc43CrosswalkEdge.Props = keyof Unspsc43CrosswalkEdge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Unspsc43CrosswalkEdge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Unspsc43CrosswalkEdge';
  primaryKeyApiName: 'crosswalkEdgeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Unspsc43CrosswalkEdge.ObjectSet;
    props: Unspsc43CrosswalkEdge.Props;
    linksType: Unspsc43CrosswalkEdge.Links;
    strictProps: Unspsc43CrosswalkEdge.StrictProps;
    requiredProps: 'crosswalkEdgeId';
    apiName: 'Unspsc43CrosswalkEdge';
    description: 'Deterministic typed crosswalk link connecting UNSPSC-43 concepts to external registries.';
    displayName: 'UNSPSC-43 Crosswalk Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      sourceConcept: $ObjectMetadata.Link<Unspsc43ConceptNode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crosswalkEdgeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrosswalkEdgeId'
       */
      crosswalkEdgeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MappingRelation'
       */
      mappingRelation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetConceptCode'
       */
      targetConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSchemeCode'
       */
      targetSchemeCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Unspsc43CrosswalkEdge';
    status: 'ACTIVE';
    titleProperty: 'crosswalkEdgeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Unspsc43CrosswalkEdge = {
  type: 'object',
  apiName: 'Unspsc43CrosswalkEdge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crosswalkEdgeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Unspsc43CrosswalkEdge',
  },
} satisfies Unspsc43CrosswalkEdge & { internalDoNotUseMetadata: { rid: string } } as Unspsc43CrosswalkEdge;
