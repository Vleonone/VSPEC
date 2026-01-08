/**
 * VSPEC Asset Library Index
 * Centralized registry for all project assets
 */

// Illustrations - Editorial
export { default as ShieldCheckIllustration } from './illustrations/editorial/illustration-3d-shield-check-v1';

// Illustrations - Comic
export { default as MultitaskCharacterIllustration } from './illustrations/comic/illustration-multitask-character-v1';

// Logos
export { default as VspecLogoGray } from './logos/logo-vspec-gray-v1';
export { default as VspecWordmarkGray } from './logos/logo-vspec-wordmark-gray';

// Asset Metadata
export const ASSET_REGISTRY = {
  illustrations: {
    editorial: {
      'shield-check-v1': {
        name: 'illustration-3d-shield-check-v1',
        component: 'ShieldCheckIllustration',
        style: '3D rendered',
        colors: ['orange', 'amber', 'white'],
        purpose: 'security, verification, trust, protection',
        dimensions: '128.602x146.656',
        version: 1
      }
    },
    comic: {
      'multitask-character-v1': {
        name: 'illustration-multitask-character-v1',
        component: 'MultitaskCharacterIllustration',
        style: 'hand-drawn line art',
        colors: ['customizable (default: blue)'],
        purpose: 'productivity, multitasking, documentation, busy workflow',
        dimensions: '576.204x485.859',
        version: 1
      }
    }
  },
  logos: {
    'vspec-gray-v1': {
      name: 'logo-vspec-gray-v1',
      component: 'VspecLogoGray',
      style: 'grayscale wordmark',
      colors: ['gray shades'],
      purpose: 'VSPEC brand logo with gray treatment',
      version: 1
    },
    'vspec-wordmark-gray': {
      name: 'logo-vspec-wordmark-gray',
      component: 'VspecWordmarkGray',
      style: 'grayscale wordmark',
      colors: ['gray shades'],
      purpose: 'VSPEC brand wordmark with gray treatment',
      version: 1
    }
  }
};