import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CosciGenePool } from './CosciGenePool.js';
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

export namespace AkariPersona {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lightWeight'
    | 'lineWeight'
    | 'personaId'
    | 'personaName'
    | 'personaTagline'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly genePools: CosciGenePool.ObjectSet;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LightWeight'
     */
    readonly lightWeight: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LineWeight'
     */
    readonly lineWeight: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonaId'
     */
    readonly personaId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PersonaName'
     */
    readonly personaName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonaTagline'
     */
    readonly personaTagline: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AkariPersona, AkariPersona.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AkariPersona.Props = keyof AkariPersona.Props,
  > = $Osdk.Instance<AkariPersona, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AkariPersona.Props = keyof AkariPersona.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AkariPersona extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AkariPersona';
  primaryKeyApiName: 'personaId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AkariPersona.ObjectSet;
    props: AkariPersona.Props;
    linksType: AkariPersona.Links;
    strictProps: AkariPersona.StrictProps;
    requiredProps: 'personaId';
    apiName: 'AkariPersona';
    description: "The Akari (アカリ) illustrator persona definition — '線と光にこだわる絵師。網羅より一点突破' — used to flavor the closed gene pool for illustration generation.";
    displayName: 'Akari Persona';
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
      genePools: $ObjectMetadata.Link<CosciGenePool, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'personaId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LightWeight'
       */
      lightWeight: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LineWeight'
       */
      lineWeight: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaId'
       */
      personaId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaName'
       */
      personaName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonaTagline'
       */
      personaTagline: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AkariPersona';
    status: 'ACTIVE';
    titleProperty: 'personaId';
    type: 'object';
    visibility: undefined;
  };
}

export const AkariPersona = {
  type: 'object',
  apiName: 'AkariPersona',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'personaId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AkariPersona',
  },
} satisfies AkariPersona & { internalDoNotUseMetadata: { rid: string } } as AkariPersona;
