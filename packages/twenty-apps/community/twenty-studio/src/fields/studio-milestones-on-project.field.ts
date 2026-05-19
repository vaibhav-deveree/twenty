import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import { STUDIO_PROJECT_UNIVERSAL_IDENTIFIER } from '../objects/studio-project.object';
import { STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER } from '../objects/studio-milestone.object';
import { PROJECT_ON_STUDIO_MILESTONE_ID, STUDIO_MILESTONES_ON_PROJECT_ID } from './project-on-studio-milestone.field';

export default defineField({
  universalIdentifier: STUDIO_MILESTONES_ON_PROJECT_ID,
  objectUniversalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'studioMilestones',
  label: 'Milestones',
  icon: 'IconTarget',
  relationTargetObjectMetadataUniversalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: PROJECT_ON_STUDIO_MILESTONE_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    onDelete: OnDeleteAction.CASCADE,
  },
});
