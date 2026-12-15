import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSupplyDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryDate: {
      displayName: 'DeliveryDate';
      multiplicity: false;
      nullable: true;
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
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOrdered: {
      displayName: 'QuantityOrdered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quantityReceived: {
      displayName: 'QuantityReceived';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplyRecordId: {
      displayName: 'SupplyRecordId';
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
   * Records the actual delivery of a supply order against a coordination record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly orderDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOrdered: ActionParam.PrimitiveType<'integer'>;

    readonly quantityReceived: ActionParam.PrimitiveType<'integer'>;

    readonly supplyRecordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the actual delivery of a supply order against a coordination record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSupplyDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSupplyDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the actual delivery of a supply order against a coordination record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveryDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderDate]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOrdered
 * @param {ActionParam.PrimitiveType<"integer">} quantityReceived
 * @param {ActionParam.PrimitiveType<"string">} supplyRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSupplyDelivery extends ActionDefinition<recordSupplyDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSupplyDelivery';
    description: 'Records the actual delivery of a supply order against a coordination record.';
    displayName: 'Record Supply Delivery';
    modifiedEntities: {
      SupplyCoordinationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSupplyDelivery.ParamsDefinition;
    rid: 'ri.action.record-supply-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-supply-delivery';

    signatures: recordSupplyDelivery.Signatures;
  };
  apiName: 'recordSupplyDelivery';
  type: 'action';
  unsanitizedApiName: 'record-supply-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSupplyDelivery: recordSupplyDelivery = {
  apiName: 'recordSupplyDelivery',
  type: 'action',
  unsanitizedApiName: 'record-supply-delivery',
  osdkMetadata: $osdkMetadata,
};
