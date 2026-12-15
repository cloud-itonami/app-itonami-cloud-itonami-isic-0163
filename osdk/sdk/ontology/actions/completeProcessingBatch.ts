import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeProcessingBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchNumber: {
      displayName: 'BatchNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentId: {
      displayName: 'EquipmentId';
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
    operatorStaffId: {
      displayName: 'OperatorStaffId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processingPhase: {
      displayName: 'ProcessingPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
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
   * Marks a processing batch as completed, recording final defect rate and evidence checklist status. Governor enforces moisture-defect and foreign-matter hard gates.
   */
  export interface Params {
    readonly batchNumber: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorStaffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly processingPhase: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a processing batch as completed, recording final defect rate and evidence checklist status. Governor enforces moisture-defect and foreign-matter hard gates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeProcessingBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeProcessingBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a processing batch as completed, recording final defect rate and evidence checklist status. Governor enforces moisture-defect and foreign-matter hard gates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [operatorStaffId]
 * @param {ActionParam.PrimitiveType<"string">} processingPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeProcessingBatch extends ActionDefinition<completeProcessingBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeProcessingBatch';
    description: 'Marks a processing batch as completed, recording final defect rate and evidence checklist status. Governor enforces moisture-defect and foreign-matter hard gates.';
    displayName: 'Complete Processing Batch';
    modifiedEntities: {
      ProcessingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: completeProcessingBatch.ParamsDefinition;
    rid: 'ri.action.complete-processing-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-processing-batch';

    signatures: completeProcessingBatch.Signatures;
  };
  apiName: 'completeProcessingBatch';
  type: 'action';
  unsanitizedApiName: 'complete-processing-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeProcessingBatch: completeProcessingBatch = {
  apiName: 'completeProcessingBatch',
  type: 'action',
  unsanitizedApiName: 'complete-processing-batch',
  osdkMetadata: $osdkMetadata,
};
