import { defineObject, FieldType } from 'twenty-sdk/define';

export const STUDIO_PROJECT_UNIVERSAL_IDENTIFIER = '914c1d9f-36be-4c0a-b18d-8f936951d4e9';
export const NAME_FIELD_UNIVERSAL_IDENTIFIER = '5cdb0251-fdc5-4302-8cf5-b1a8769b2998';

export default defineObject({
  universalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'studioProject',
  namePlural: 'studioProjects',
  labelSingular: 'Studio Project',
  labelPlural: 'Studio Projects',
  description: 'A project managed in Twenty Studio',
  icon: 'IconBriefcase',
  labelIdentifierFieldMetadataUniversalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      label: 'Name',
      description: "Project's name",
      icon: 'IconAbc',
      name: 'name',
    },
    {
      universalIdentifier: 'b8bf0b7d-00f9-418f-8b04-c7fbd5aeea6f',
      type: FieldType.NUMBER,
      label: 'Budget',
      description: 'Project Budget',
      icon: 'IconCurrencyDollar',
      name: 'budget',
    },
    {
      universalIdentifier: '6c5b7a55-4993-4d0b-997d-c35e0e3c9195',
      type: FieldType.TEXT,
      label: 'Portal Token',
      description: 'Secret token for the client portal',
      icon: 'IconLock',
      name: 'portalToken',
    },
  ],
});
