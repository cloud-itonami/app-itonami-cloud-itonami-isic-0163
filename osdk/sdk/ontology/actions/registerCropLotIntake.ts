import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCropLotIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropType: {
      displayName: 'CropType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    intakeWeightKg: {
      displayName: 'IntakeWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originFieldId: {
      displayName: 'OriginFieldId';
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
   * Registers a new crop lot at facility intake, validating moisture content and assigning a processing phase. Governor enforces batch-registration gate before acceptance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropType: ActionParam.PrimitiveType<'string'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly intakeWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly originFieldId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new crop lot at facility intake, validating moisture content and assigning a processing phase. Governor enforces batch-registration gate before acceptance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCropLotIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCropLotIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new crop lot at facility intake, validating moisture content and assigning a processing phase. Governor enforces batch-registration gate before acceptance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropType
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} intakeWeightKg
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"string">} originFieldId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCropLotIntake extends ActionDefinition<registerCropLotIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCropLotIntake';
    description: 'Registers a new crop lot at facility intake, validating moisture content and assigning a processing phase. Governor enforces batch-registration gate before acceptance.';
    displayName: 'Register Crop Lot Intake';
    modifiedEntities: {
      CropLot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCropLotIntake.ParamsDefinition;
    rid: 'ri.action.register-crop-lot-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-crop-lot-intake';

    signatures: registerCropLotIntake.Signatures;
  };
  apiName: 'registerCropLotIntake';
  type: 'action';
  unsanitizedApiName: 'register-crop-lot-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCropLotIntake: registerCropLotIntake = {
  apiName: 'registerCropLotIntake',
  type: 'action',
  unsanitizedApiName: 'register-crop-lot-intake',
  osdkMetadata: $osdkMetadata,
};
