import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MurakumoJob } from './MurakumoJob.js';
import type { TournamentRound } from './TournamentRound.js';
import type { SculptPersona } from './SculptPersona.js';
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

export namespace SculptCandidate {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isGameReady'
    | 'meshFormat'
    | 'polygonCount'
    | 'sourceJobId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vertexCount';

  export interface Links {
    readonly governingPersona: $SingleLinkAccessor<SculptPersona>;
    readonly judgedInRounds: TournamentRound.ObjectSet;
    readonly sourceJob: $SingleLinkAccessor<MurakumoJob>;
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
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGameReady'
     */
    readonly isGameReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeshFormat'
     */
    readonly meshFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolygonCount'
     */
    readonly polygonCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceJobId'
     */
    readonly sourceJobId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VertexCount'
     */
    readonly vertexCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SculptCandidate, SculptCandidate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SculptCandidate.Props = keyof SculptCandidate.Props,
  > = $Osdk.Instance<SculptCandidate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SculptCandidate.Props = keyof SculptCandidate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SculptCandidate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SculptCandidate';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SculptCandidate.ObjectSet;
    props: SculptCandidate.Props;
    linksType: SculptCandidate.Links;
    strictProps: SculptCandidate.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SculptCandidate';
    description: 'A candidate 3D model produced by a murakumo job, eligible for co-scientist tournament judging.';
    displayName: 'Sculpt Candidate';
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
      governingPersona: $ObjectMetadata.Link<SculptPersona, false>;
      judgedInRounds: $ObjectMetadata.Link<TournamentRound, true>;
      sourceJob: $ObjectMetadata.Link<MurakumoJob, false>;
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
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGameReady'
       */
      isGameReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeshFormat'
       */
      meshFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolygonCount'
       */
      polygonCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceJobId'
       */
      sourceJobId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VertexCount'
       */
      vertexCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.SculptCandidate';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SculptCandidate = {
  type: 'object',
  apiName: 'SculptCandidate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SculptCandidate',
  },
} satisfies SculptCandidate & { internalDoNotUseMetadata: { rid: string } } as SculptCandidate;
