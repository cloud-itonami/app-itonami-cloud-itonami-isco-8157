import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LaundryPlantSchedule } from './LaundryPlantSchedule.js';
import type { LaundryBatchTask } from './LaundryBatchTask.js';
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

export namespace LaundryCrewMember {
  export type PropertyKeys =
    | 'activeStatus'
    | 'batchTaskId'
    | 'certificationLevel'
    | 'createdAt'
    | 'crewMemberId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hireDate'
    | 'iscoCode'
    | 'operatorName'
    | 'scheduleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedSchedules: $SingleLinkAccessor<LaundryPlantSchedule>;
    readonly ownedBatchTasks: $SingleLinkAccessor<LaundryBatchTask>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchTaskId'
     */
    readonly batchTaskId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrewMemberId'
     */
    readonly crewMemberId: $PropType['string'];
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
     *   display name: 'HireDate'
     */
    readonly hireDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorName'
     */
    readonly operatorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LaundryCrewMember, LaundryCrewMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryCrewMember.Props = keyof LaundryCrewMember.Props,
  > = $Osdk.Instance<LaundryCrewMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryCrewMember.Props = keyof LaundryCrewMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LaundryCrewMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LaundryCrewMember';
  primaryKeyApiName: 'crewMemberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LaundryCrewMember.ObjectSet;
    props: LaundryCrewMember.Props;
    linksType: LaundryCrewMember.Links;
    strictProps: LaundryCrewMember.StrictProps;
    requiredProps: 'crewMemberId';
    apiName: 'LaundryCrewMember';
    description: 'An individual operator (ISCO-08 8157) assigned to a laundry plant, holding identity and qualification records.';
    displayName: 'Laundry Crew Member';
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
      assignedSchedules: $ObjectMetadata.Link<LaundryPlantSchedule, false>;
      ownedBatchTasks: $ObjectMetadata.Link<LaundryBatchTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'crewMemberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchTaskId'
       */
      batchTaskId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrewMemberId'
       */
      crewMemberId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HireDate'
       */
      hireDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorName'
       */
      operatorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LaundryCrewMember';
    status: 'ACTIVE';
    titleProperty: 'crewMemberId';
    type: 'object';
    visibility: undefined;
  };
}

export const LaundryCrewMember = {
  type: 'object',
  apiName: 'LaundryCrewMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'crewMemberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LaundryCrewMember',
  },
} satisfies LaundryCrewMember & { internalDoNotUseMetadata: { rid: string } } as LaundryCrewMember;
