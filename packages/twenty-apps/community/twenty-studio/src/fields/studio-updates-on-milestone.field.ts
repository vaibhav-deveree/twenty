import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import { STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER } from '../objects/studio-milestone.object';
import { STUDIO_UPDATE_UNIVERSAL_IDENTIFIER } from '../objects/studio-update.object';
import { MILESTONE_ON_STUDIO_UPDATE_ID, STUDIO_UPDATES_ON_MILESTONE_ID } from './milestone-on-studio-update.field';

export default defineField({
  universalIdentifier: STUDIO_UPDATES_ON_MILESTONE_ID,
  objectUniversalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'studioUpdates',
  label: 'Updates',
  icon: 'IconMessageReport',
  relationTargetObjectMetadataUniversalIdentifier: STUDIO_UPDATE_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier: MILESTONE_ON_STUDIO_UPDATE_ID,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    onDelete: OnDeleteAction.CASCADE,
  },
});
