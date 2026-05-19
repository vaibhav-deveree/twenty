import { defineObject, FieldType } from 'twenty-sdk/define';

export enum MilestoneStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  APPROVED = 'APPROVED',
}

export const STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER = 'edf1f9ee-e455-4b77-bad3-bcce1f9fd04c';
export const TITLE_FIELD_UNIVERSAL_IDENTIFIER = '82d21dd1-d1c8-471c-8e19-44ecb578decc';

export default defineObject({
  universalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'studioMilestone',
  namePlural: 'studioMilestones',
  labelSingular: 'Studio Milestone',
  labelPlural: 'Studio Milestones',
  description: 'A milestone within a Studio Project',
  icon: 'IconTarget',
  labelIdentifierFieldMetadataUniversalIdentifier: TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      label: 'Title',
      description: 'Milestone Title',
      icon: 'IconAbc',
      name: 'title',
    },
    {
      universalIdentifier: 'b31d261a-886a-472e-993a-c9a5c15ae74a',
      type: FieldType.TEXT,
      label: 'Description',
      description: 'Milestone Description',
      icon: 'IconAlignLeft',
      name: 'description',
    },
    {
      universalIdentifier: '6453bb0b-a6e3-4684-a5cd-82e4f2ae03fb',
      type: FieldType.SELECT,
      label: 'Status',
      icon: 'IconActivity',
      defaultValue: `'${MilestoneStatus.TODO}'`,
      options: [
        {
          id: '21941a57-4c58-4cd4-9769-d635065ac74a',
          value: MilestoneStatus.TODO,
          label: 'To Do',
          position: 0,
          color: 'gray',
        },
        {
          id: 'f2146c12-fd30-4709-8cdc-9f392ed8c8cc',
          value: MilestoneStatus.IN_PROGRESS,
          label: 'In Progress',
          position: 1,
          color: 'blue',
        },
        {
          id: '7ec1a265-047b-429c-93b3-70f5ac6088c8',
          value: MilestoneStatus.REVIEW,
          label: 'Review',
          position: 2,
          color: 'orange',
        },
        {
          id: '08b954df-be1a-4e11-b4b9-e23deff163bb',
          value: MilestoneStatus.APPROVED,
          label: 'Approved',
          position: 3,
          color: 'green',
        },
      ],
      name: 'status',
    },
    {
      universalIdentifier: '4c69eeff-9c7a-4217-931c-b09906d395b8',
      type: FieldType.DATE_TIME,
      label: 'Due Date',
      icon: 'IconCalendarEvent',
      isNullable: true,
      defaultValue: null,
      name: 'dueDate',
    },
    {
      universalIdentifier: '4add1a56-2963-464e-9a47-b1c2bf709d57',
      type: FieldType.TEXT,
      label: 'GitHub Ref',
      description: 'Associated GitHub commit or issue ref',
      icon: 'IconBrandGithub',
      name: 'githubRef',
    },
  ],
});
