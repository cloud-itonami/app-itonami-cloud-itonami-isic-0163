import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateQualityConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedLotCount: {
      displayName: 'AffectedLotCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    concernType: {
      displayName: 'ConcernType';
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
    detectedAt: {
      displayName: 'DetectedAt';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Creates a quality concern record when defect rate, pest infestation, or pesticide-residue exceedance is detected. Triggers Governor hard-gate review for unresolved quality flags.
   */
  export interface Params {
    readonly affectedLotCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a quality concern record when defect rate, pest infestation, or pesticide-residue exceedance is detected. Triggers Governor hard-gate review for unresolved quality flags.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateQualityConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateQualityConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a quality concern record when defect rate, pest infestation, or pesticide-residue exceedance is detected. Triggers Governor hard-gate review for unresolved quality flags.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedLotCount]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateQualityConcern extends ActionDefinition<escalateQualityConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateQualityConcern';
    description: 'Creates a quality concern record when defect rate, pest infestation, or pesticide-residue exceedance is detected. Triggers Governor hard-gate review for unresolved quality flags.';
    displayName: 'Escalate Quality Concern';
    modifiedEntities: {
      QualityConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateQualityConcern.ParamsDefinition;
    rid: 'ri.action.escalate-quality-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-quality-concern';

    signatures: escalateQualityConcern.Signatures;
  };
  apiName: 'escalateQualityConcern';
  type: 'action';
  unsanitizedApiName: 'escalate-quality-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateQualityConcern: escalateQualityConcern = {
  apiName: 'escalateQualityConcern',
  type: 'action',
  unsanitizedApiName: 'escalate-quality-concern',
  osdkMetadata: $osdkMetadata,
};
