import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { STUDIO_PROJECT_UNIVERSAL_IDENTIFIER } from '../objects/studio-project.object';
import { COMPANY_ON_STUDIO_PROJECT_ID, STUDIO_PROJECTS_ON_COMPANY_ID } from './company-on-studio-project.field';

export default defineField({
  universalIdentifier: STUDIO_PROJECTS_ON_COMPANY_ID,
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'studioProjects',
  label: 'Studio Projects',
  icon: 'IconBriefcase',
  relationTargetObjectMetadataUniversalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: COMPANY_ON_STUDIO_PROJECT_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    onDelete: OnDeleteAction.CASCADE,
  },
});
