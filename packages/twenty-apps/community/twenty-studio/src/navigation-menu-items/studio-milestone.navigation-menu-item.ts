import { defineNavigationMenuItem } from 'twenty-sdk/define';
import { NavigationMenuItemType } from 'twenty-shared/types';
import { STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER } from '../objects/studio-milestone.object';

export default defineNavigationMenuItem({
  universalIdentifier: '7414ec2d-5083-403e-8fc9-454e13b41cab',
  position: 1,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: STUDIO_MILESTONE_UNIVERSAL_IDENTIFIER,
});
