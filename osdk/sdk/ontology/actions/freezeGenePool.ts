import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace freezeGenePool {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frozenAt: {
      displayName: 'FrozenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    personaId: {
      displayName: 'PersonaId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    poolId: {
      displayName: 'PoolId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolVersion: {
      displayName: 'PoolVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedCount: {
      displayName: 'SeedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Freeze the current version of the Cosci gene pool, preventing further seed mutations and incrementing the version.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frozenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly personaId?: ActionParam.PrimitiveType<'string'> | null;

    readonly poolId: ActionParam.PrimitiveType<'string'>;

    readonly poolVersion: ActionParam.PrimitiveType<'string'>;

    readonly seedCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Freeze the current version of the Cosci gene pool, preventing further seed mutations and incrementing the version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: freezeGenePool.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<freezeGenePool.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Freeze the current version of the Cosci gene pool, preventing further seed mutations and incrementing the version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [frozenAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} [personaId]
 * @param {ActionParam.PrimitiveType<"string">} poolId
 * @param {ActionParam.PrimitiveType<"string">} poolVersion
 * @param {ActionParam.PrimitiveType<"integer">} seedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface freezeGenePool extends ActionDefinition<freezeGenePool.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'freezeGenePool';
    description: 'Freeze the current version of the Cosci gene pool, preventing further seed mutations and incrementing the version.';
    displayName: 'Freeze Gene Pool';
    modifiedEntities: {
      CosciGenePool: {
        created: true;
        modified: false;
      };
    };
    parameters: freezeGenePool.ParamsDefinition;
    rid: 'ri.action.freeze-gene-pool';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'freeze-gene-pool';

    signatures: freezeGenePool.Signatures;
  };
  apiName: 'freezeGenePool';
  type: 'action';
  unsanitizedApiName: 'freeze-gene-pool';
  osdkMetadata: typeof $osdkMetadata;
}

export const freezeGenePool: freezeGenePool = {
  apiName: 'freezeGenePool',
  type: 'action',
  unsanitizedApiName: 'freeze-gene-pool',
  osdkMetadata: $osdkMetadata,
};
