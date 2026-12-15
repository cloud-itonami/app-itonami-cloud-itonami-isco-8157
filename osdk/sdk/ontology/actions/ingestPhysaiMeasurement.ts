import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestPhysaiMeasurement {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isWithinThreshold: {
      displayName: 'IsWithinThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorType: {
      displayName: 'SensorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Ingests a new physical-AI sensor measurement and validates it against operational thresholds.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly sensorType: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new physical-AI sensor measurement and validates it against operational thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestPhysaiMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestPhysaiMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new physical-AI sensor measurement and validates it against operational thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} sensorType
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestPhysaiMeasurement extends ActionDefinition<ingestPhysaiMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestPhysaiMeasurement';
    description: 'Ingests a new physical-AI sensor measurement and validates it against operational thresholds.';
    displayName: 'Ingest Physai Measurement';
    modifiedEntities: {
      PhysaiMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestPhysaiMeasurement.ParamsDefinition;
    rid: 'ri.action.ingest-physai-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-physai-measurement';

    signatures: ingestPhysaiMeasurement.Signatures;
  };
  apiName: 'ingestPhysaiMeasurement';
  type: 'action';
  unsanitizedApiName: 'ingest-physai-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestPhysaiMeasurement: ingestPhysaiMeasurement = {
  apiName: 'ingestPhysaiMeasurement',
  type: 'action',
  unsanitizedApiName: 'ingest-physai-measurement',
  osdkMetadata: $osdkMetadata,
};
