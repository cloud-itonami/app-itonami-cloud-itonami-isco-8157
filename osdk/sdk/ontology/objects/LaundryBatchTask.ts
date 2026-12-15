import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LaundryPlantSchedule } from './LaundryPlantSchedule.js';
import type { LaundryCrewMember } from './LaundryCrewMember.js';
import type { GovernorDecisionLog } from './GovernorDecisionLog.js';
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

export namespace LaundryBatchTask {
  export type PropertyKeys =
    | 'batchTaskId'
    | 'createdAt'
    | 'decisionLogId'
    | 'egressPermitted'
    | 'estimatedDuration'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'machineId'
    | 'scheduleId'
    | 'startedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'washCycleType';

  export interface Links {
    readonly assignedCrewMembers: LaundryCrewMember.ObjectSet;
    readonly parentDecisionLog: $SingleLinkAccessor<GovernorDecisionLog>;
    readonly parentSchedule: $SingleLinkAccessor<LaundryPlantSchedule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchTaskId'
     */
    readonly batchTaskId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionLogId'
     */
    readonly decisionLogId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDuration'
     */
    readonly estimatedDuration: $PropType['integer'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WashCycleType'
     */
    readonly washCycleType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LaundryBatchTask, LaundryBatchTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryBatchTask.Props = keyof LaundryBatchTask.Props,
  > = $Osdk.Instance<LaundryBatchTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LaundryBatchTask.Props = keyof LaundryBatchTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LaundryBatchTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LaundryBatchTask';
  primaryKeyApiName: 'batchTaskId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LaundryBatchTask.ObjectSet;
    props: LaundryBatchTask.Props;
    linksType: LaundryBatchTask.Links;
    strictProps: LaundryBatchTask.StrictProps;
    requiredProps: 'batchTaskId';
    apiName: 'LaundryBatchTask';
    description: 'A discrete laundry processing task assigned to a machine and crew, tracking wash cycle parameters and completion status.';
    displayName: 'Laundry Batch Task';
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
      assignedCrewMembers: $ObjectMetadata.Link<LaundryCrewMember, true>;
      parentDecisionLog: $ObjectMetadata.Link<GovernorDecisionLog, false>;
      parentSchedule: $ObjectMetadata.Link<LaundryPlantSchedule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchTaskId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchTaskId'
       */
      batchTaskId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionLogId'
       */
      decisionLogId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDuration'
       */
      estimatedDuration: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WashCycleType'
       */
      washCycleType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LaundryBatchTask';
    status: 'ACTIVE';
    titleProperty: 'batchTaskId';
    type: 'object';
    visibility: undefined;
  };
}

export const LaundryBatchTask = {
  type: 'object',
  apiName: 'LaundryBatchTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchTaskId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LaundryBatchTask',
  },
} satisfies LaundryBatchTask & { internalDoNotUseMetadata: { rid: string } } as LaundryBatchTask;
