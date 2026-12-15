import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace tickGovernorLoop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetCapTokens: {
      displayName: 'BudgetCapTokens';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTickAt: {
      displayName: 'LastTickAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxConcurrentJobs: {
      displayName: 'MaxConcurrentJobs';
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
   * Execute one tick of the durable outer loop: check job leases, enforce budget caps, and advance the governor state.
   */
  export interface Params {
    readonly budgetCapTokens: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTickAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxConcurrentJobs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute one tick of the durable outer loop: check job leases, enforce budget caps, and advance the governor state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: tickGovernorLoop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<tickGovernorLoop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute one tick of the durable outer loop: check job leases, enforce budget caps, and advance the governor state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} budgetCapTokens
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTickAt]
 * @param {ActionParam.PrimitiveType<"integer">} maxConcurrentJobs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface tickGovernorLoop extends ActionDefinition<tickGovernorLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tickGovernorLoop';
    description: 'Execute one tick of the durable outer loop: check job leases, enforce budget caps, and advance the governor state.';
    displayName: 'Tick Governor Loop';
    modifiedEntities: {
      AssetGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: tickGovernorLoop.ParamsDefinition;
    rid: 'ri.action.tick-governor-loop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'tick-governor-loop';

    signatures: tickGovernorLoop.Signatures;
  };
  apiName: 'tickGovernorLoop';
  type: 'action';
  unsanitizedApiName: 'tick-governor-loop';
  osdkMetadata: typeof $osdkMetadata;
}

export const tickGovernorLoop: tickGovernorLoop = {
  apiName: 'tickGovernorLoop',
  type: 'action',
  unsanitizedApiName: 'tick-governor-loop',
  osdkMetadata: $osdkMetadata,
};
