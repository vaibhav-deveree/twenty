import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import { STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER } from '../objects/studio-milestone.object';
import { STUDIO_UPDATE_UNIVERSAL_IDENTIFIER } from '../objects/studio-update.object';

export const MILESTONE_ON_STUDIO_UPDATE_ID = 'f1fa8993-c236-4ede-83e3-41f8d4a68be3';
export const STUDIO_UPDATES_ON_MILESTONE_ID = '49c8600a-3b48-4ec2-a6f5-41618d09f3f9';

export default defineField({
  universalIdentifier: MILESTONE_ON_STUDIO_UPDATE_ID,
  objectUniversalIdentifier: STUDIO_UPDATE_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'milestone',
  label: 'Milestone',
  icon: 'IconTarget',
  relationTargetObjectMetadataUniversalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: STUDIO_UPDATES_ON_MILESTONE_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'milestoneId',
  },
});
