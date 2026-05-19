import { defineNavigationMenuItem } from 'twenty-sdk/define';
import { NavigationMenuItemType } from 'twenty-shared/types';
import { STUDIO_PROJECT_UNIVERSAL_IDENTIFIER } from '../objects/studio-project.object';

export default defineNavigationMenuItem({
  universalIdentifier: '7d177a41-aa22-4b76-8407-fdaac63696da',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: STUDIO_PROJECT_UNIVERSAL_IDENTIFIER,
});
