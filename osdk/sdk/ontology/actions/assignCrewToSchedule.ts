import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToSchedule {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plantName: {
      displayName: 'PlantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    supplyRecordId: {
      displayName: 'SupplyRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    throughputTarget: {
      displayName: 'ThroughputTarget';
      multiplicity: false;
      nullable: true;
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
   * Assigns one or more laundry crew members to an active plant schedule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plantName: ActionParam.PrimitiveType<'string'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly supplyRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly throughputTarget?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns one or more laundry crew members to an active plant schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns one or more laundry crew members to an active plant schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} plantName
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} [supplyRecordId]
 * @param {ActionParam.PrimitiveType<"integer">} [throughputTarget]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToSchedule extends ActionDefinition<assignCrewToSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToSchedule';
    description: 'Assigns one or more laundry crew members to an active plant schedule.';
    displayName: 'Assign Crew to Schedule';
    modifiedEntities: {
      LaundryPlantSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToSchedule.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-schedule';

    signatures: assignCrewToSchedule.Signatures;
  };
  apiName: 'assignCrewToSchedule';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToSchedule: assignCrewToSchedule = {
  apiName: 'assignCrewToSchedule',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-schedule',
  osdkMetadata: $osdkMetadata,
};
