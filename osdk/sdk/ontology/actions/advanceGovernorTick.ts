import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceGovernorTick {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetRemaining: {
      displayName: 'BudgetRemaining';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governorState: {
      displayName: 'GovernorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLeaseActive: {
      displayName: 'IsLeaseActive';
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
   * Execute one tick of the durable outer loop, checking budget, lease status, and job completion.
   */
  export interface Params {
    readonly budgetRemaining: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorState: ActionParam.PrimitiveType<'string'>;

    readonly isLeaseActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTickAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxConcurrentJobs: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute one tick of the durable outer loop, checking budget, lease status, and job completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceGovernorTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceGovernorTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute one tick of the durable outer loop, checking budget, lease status, and job completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetRemaining
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorState
 * @param {ActionParam.PrimitiveType<"boolean">} [isLeaseActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTickAt]
 * @param {ActionParam.PrimitiveType<"integer">} maxConcurrentJobs
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceGovernorTick extends ActionDefinition<advanceGovernorTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceGovernorTick';
    description: 'Execute one tick of the durable outer loop, checking budget, lease status, and job completion.';
    displayName: 'Advance Governor Tick';
    modifiedEntities: {
      AssetGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceGovernorTick.ParamsDefinition;
    rid: 'ri.action.advance-governor-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-governor-tick';

    signatures: advanceGovernorTick.Signatures;
  };
  apiName: 'advanceGovernorTick';
  type: 'action';
  unsanitizedApiName: 'advance-governor-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceGovernorTick: advanceGovernorTick = {
  apiName: 'advanceGovernorTick',
  type: 'action',
  unsanitizedApiName: 'advance-governor-tick',
  osdkMetadata: $osdkMetadata,
};
