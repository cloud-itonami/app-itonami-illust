import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMurakumoJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetTokens: {
      displayName: 'BudgetTokens';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isLeased: {
      displayName: 'IsLeased';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolId: {
      displayName: 'PoolId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a new illustration generation job to the Murakumo fleet using the active Cosci gene pool, allocating budget tokens and acquiring a lease.
   */
  export interface Params {
    readonly budgetTokens?: ActionParam.PrimitiveType<'integer'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isLeased?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly poolId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new illustration generation job to the Murakumo fleet using the active Cosci gene pool, allocating budget tokens and acquiring a lease.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMurakumoJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMurakumoJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new illustration generation job to the Murakumo fleet using the active Cosci gene pool, allocating budget tokens and acquiring a lease.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [budgetTokens]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isLeased]
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} [poolId]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMurakumoJob extends ActionDefinition<submitMurakumoJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMurakumoJob';
    description: 'Submit a new illustration generation job to the Murakumo fleet using the active Cosci gene pool, allocating budget tokens and acquiring a lease.';
    displayName: 'Submit Murakumo Job';
    modifiedEntities: {
      MurakumoGenJob: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMurakumoJob.ParamsDefinition;
    rid: 'ri.action.submit-murakumo-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-murakumo-job';

    signatures: submitMurakumoJob.Signatures;
  };
  apiName: 'submitMurakumoJob';
  type: 'action';
  unsanitizedApiName: 'submit-murakumo-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMurakumoJob: submitMurakumoJob = {
  apiName: 'submitMurakumoJob',
  type: 'action',
  unsanitizedApiName: 'submit-murakumo-job',
  osdkMetadata: $osdkMetadata,
};
