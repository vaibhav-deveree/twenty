import { defineField, FieldType, RelationType, OnDeleteAction, STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { STUDIO_PROJECT_UNIVERSAL_IDENTIFIER } from '../objects/studio-project.object';

export const COMPANY_ON_STUDIO_PROJECT_ID = 'ce7023c1-e922-4e42-b9a3-2f2e4ab6dbe8';
export const STUDIO_PROJECTS_ON_COMPANY_ID = 'f60b71fc-caf5-4045-accf-b27761680833';

export default defineField({
  universalIdentifier: COMPANY_ON_STUDIO_PROJECT_ID,
  objectUniversalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'client',
  label: 'Client (Company)',
  icon: 'IconBuildingCommunity',
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: STUDIO_PROJECTS_ON_COMPANY_ID,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'clientId',
  },
});
