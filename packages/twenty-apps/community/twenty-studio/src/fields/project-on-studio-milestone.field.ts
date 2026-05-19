import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import { STUDIO_PROJECT_UNIVERSAL_IDENTIFIER } from '../objects/studio-project.object';
import { STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER } from '../objects/studio-milestone.object';

export const PROJECT_ON_STUDIO_MILESTONE_ID = '6b4c7713-0779-4b31-9ef1-0a8e0d72589a';
export const STUDIO_MILESTONES_ON_PROJECT_ID = 'ac1858f1-c4dc-4114-bb0d-c8a09d9703e1';

export default defineField({
  universalIdentifier: PROJECT_ON_STUDIO_MILESTONE_ID,
  objectUniversalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'project',
  label: 'Project',
  icon: 'IconBriefcase',
  relationTargetObjectMetadataUniversalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: STUDIO_MILESTONES_ON_PROJECT_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'projectId',
  },
});
