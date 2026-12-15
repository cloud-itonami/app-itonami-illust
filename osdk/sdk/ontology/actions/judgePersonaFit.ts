import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace judgePersonaFit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    personaFitScore: {
      displayName: 'PersonaFitScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    promptText: {
      displayName: 'PromptText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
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
   * Run the persona-fit judge against a generated illustration artifact, scoring it against the Akari persona profile and recording the result.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly personaFitScore: ActionParam.PrimitiveType<'double'>;

    readonly promptText: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the persona-fit judge against a generated illustration artifact, scoring it against the Akari persona profile and recording the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: judgePersonaFit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<judgePersonaFit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the persona-fit judge against a generated illustration artifact, scoring it against the Akari persona profile and recording the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"double">} personaFitScore
 * @param {ActionParam.PrimitiveType<"string">} promptText
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface judgePersonaFit extends ActionDefinition<judgePersonaFit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'judgePersonaFit';
    description: 'Run the persona-fit judge against a generated illustration artifact, scoring it against the Akari persona profile and recording the result.';
    displayName: 'Judge Persona Fit';
    modifiedEntities: {
      IllustrationArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: judgePersonaFit.ParamsDefinition;
    rid: 'ri.action.judge-persona-fit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'judge-persona-fit';

    signatures: judgePersonaFit.Signatures;
  };
  apiName: 'judgePersonaFit';
  type: 'action';
  unsanitizedApiName: 'judge-persona-fit';
  osdkMetadata: typeof $osdkMetadata;
}

export const judgePersonaFit: judgePersonaFit = {
  apiName: 'judgePersonaFit',
  type: 'action',
  unsanitizedApiName: 'judge-persona-fit',
  osdkMetadata: $osdkMetadata,
};
