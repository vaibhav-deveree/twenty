import { defineObject, FieldType } from 'twenty-sdk/define';

export const STUDIO_UPDATE_UNIVERSAL_IDENTIFIER = '5e1a9063-b887-4b69-9fee-188b7f717ffb';
export const TITLE_FIELD_UNIVERSAL_IDENTIFIER = '054c5720-1841-4414-9089-83b82d109c69';

export default defineObject({
  universalIdentifier: STUDIO_UPDATE_UNIVERSAL_IDENTIFIER,
  nameSingular: 'studioUpdate',
  namePlural: 'studioUpdates',
  labelSingular: 'Studio Update',
  labelPlural: 'Studio Updates',
  description: 'A daily summarized update for a project milestone',
  icon: 'IconMessageReport',
  labelIdentifierFieldMetadataUniversalIdentifier: TITLE_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: TITLE_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      label: 'Title',
      description: 'Update Title (e.g. Daily Sync)',
      icon: 'IconAbc',
      name: 'title',
    },
    {
      universalIdentifier: '7fb0f54c-d556-4d01-86cc-84cb49df25e0',
      type: FieldType.TEXT,
      label: 'Summary',
      description: 'AI Generated bullet point summary',
      icon: 'IconAlignLeft',
      name: 'summary',
    },
    {
      universalIdentifier: 'ee27c845-1fa1-4895-b52b-10c17f5da91c',
      type: FieldType.DATE_TIME,
      label: 'Update Date',
      icon: 'IconCalendarEvent',
      name: 'updateDate',
    },
    {
      universalIdentifier: 'e071cc17-49ec-46aa-b41b-b12949d33f67',
      type: FieldType.BOOLEAN,
      label: 'AI Generated',
      icon: 'IconRobot',
      defaultValue: true,
      name: 'aiGenerated',
    },
  ],
});
