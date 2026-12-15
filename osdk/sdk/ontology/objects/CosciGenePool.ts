import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AkariPersona } from './AkariPersona.js';
import type { MurakumoGenJob } from './MurakumoGenJob.js';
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

export namespace CosciGenePool {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'frozenAt'
    | 'governanceStatus'
    | 'isActive'
    | 'personaId'
    | 'poolId'
    | 'poolVersion'
    | 'seedCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly generationJobs: MurakumoGenJob.ObjectSet;
    readonly sourcePersona: $SingleLinkAccessor<AkariPersona>;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrozenAt'
     */
    readonly frozenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonaId'
     */
    readonly personaId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PoolId'
     */
    readonly poolId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PoolVersion'
     */
    readonly poolVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeedCount'
     */
    readonly seedCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CosciGenePool, CosciGenePool.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CosciGenePool.Props = keyof CosciGenePool.Props,
  > = $Osdk.Instance<CosciGenePool, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CosciGenePool.Props = keyof CosciGenePool.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CosciGenePool extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CosciGenePool';
  primaryKeyApiName: 'poolId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CosciGenePool.ObjectSet;
    props: CosciGenePool.Props;
    linksType: CosciGenePool.Links;
    strictProps: CosciGenePool.StrictProps;
    requiredProps: 'poolId';
    apiName: 'CosciGenePool';
    description: 'A closed gene pool of persona-flavored prompt seeds used by the illustration generation pipeline, curated from the Akari persona profile.';
    displayName: 'Cosci Gene Pool';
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
      generationJobs: $ObjectMetadata.Link<MurakumoGenJob, true>;
      sourcePersona: $ObjectMetadata.Link<AkariPersona, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'poolId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrozenAt'
       */
      frozenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaId'
       */
      personaId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PoolId'
       */
      poolId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PoolVersion'
       */
      poolVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedCount'
       */
      seedCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.CosciGenePool';
    status: 'ACTIVE';
    titleProperty: 'poolId';
    type: 'object';
    visibility: undefined;
  };
}

export const CosciGenePool = {
  type: 'object',
  apiName: 'CosciGenePool',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'poolId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CosciGenePool',
  },
} satisfies CosciGenePool & { internalDoNotUseMetadata: { rid: string } } as CosciGenePool;
