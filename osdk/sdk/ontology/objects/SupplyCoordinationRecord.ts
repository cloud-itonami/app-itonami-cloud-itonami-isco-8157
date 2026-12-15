import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LaundryPlantSchedule } from './LaundryPlantSchedule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SupplyCoordinationRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveryDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'materialType'
    | 'orderDate'
    | 'quantityOrdered'
    | 'quantityReceived'
    | 'supplyRecordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly relatedSchedules: LaundryPlantSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryDate'
     */
    readonly deliveryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderDate'
     */
    readonly orderDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityOrdered'
     */
    readonly quantityOrdered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityReceived'
     */
    readonly quantityReceived: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyRecordId'
     */
    readonly supplyRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SupplyCoordinationRecord, SupplyCoordinationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationRecord.Props = keyof SupplyCoordinationRecord.Props,
  > = $Osdk.Instance<SupplyCoordinationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationRecord.Props = keyof SupplyCoordinationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyCoordinationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyCoordinationRecord';
  primaryKeyApiName: 'supplyRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyCoordinationRecord.ObjectSet;
    props: SupplyCoordinationRecord.Props;
    linksType: SupplyCoordinationRecord.Links;
    strictProps: SupplyCoordinationRecord.StrictProps;
    requiredProps: 'supplyRecordId';
    apiName: 'SupplyCoordinationRecord';
    description: 'A record tracking supply chain coordination for laundry plant consumables including detergent, fabric softener, and packaging materials.';
    displayName: 'Supply Coordination Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      relatedSchedules: $ObjectMetadata.Link<LaundryPlantSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'supplyRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryDate'
       */
      deliveryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderDate'
       */
      orderDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityOrdered'
       */
      quantityOrdered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityReceived'
       */
      quantityReceived: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyRecordId'
       */
      supplyRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SupplyCoordinationRecord';
    status: 'ACTIVE';
    titleProperty: 'supplyRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyCoordinationRecord = {
  type: 'object',
  apiName: 'SupplyCoordinationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'supplyRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyCoordinationRecord',
  },
} satisfies SupplyCoordinationRecord & { internalDoNotUseMetadata: { rid: string } } as SupplyCoordinationRecord;
