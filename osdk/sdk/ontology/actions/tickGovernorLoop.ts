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
    budgetRemaining: {
      displayName: 'BudgetRemaining';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    governorName: {
      displayName: 'GovernorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLoopActive: {
      displayName: 'IsLoopActive';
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
    loopIteration: {
      displayName: 'LoopIteration';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Advances the durable outer loop by one iteration, checking pending artifacts and updating budget and iteration counters.
   */
  export interface Params {
    readonly budgetRemaining: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly isLoopActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTickAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopIteration: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the durable outer loop by one iteration, checking pending artifacts and updating budget and iteration counters.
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
 * Advances the durable outer loop by one iteration, checking pending artifacts and updating budget and iteration counters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetRemaining
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isLoopActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTickAt]
 * @param {ActionParam.PrimitiveType<"integer">} loopIteration
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface tickGovernorLoop extends ActionDefinition<tickGovernorLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'tickGovernorLoop';
    description: 'Advances the durable outer loop by one iteration, checking pending artifacts and updating budget and iteration counters.';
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
