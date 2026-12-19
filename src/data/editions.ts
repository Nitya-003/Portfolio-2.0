import type { EditionConfig, EditionId } from './types';

export const EDITIONS: EditionConfig[] = [
  {
    id: 'technology',
    label: 'Technology Edition',
    shortLabel: 'Technology',
    bannerSubtitle: 'Engineering Systems, AI Agents & Applied Machine Learning',
    editorialNote:
      'Leads with technical builds, software architecture dispatches, and engineering desks.',
    frontPageOrder: [
      'featured-projects',
      'skills-desk',
      'more-from-newsroom',
      'cover-story',
      'achievements-clippings',
      'journey-line',
      'sunday-column',
      'classifieds',
    ],
    emphasizedBlocks: ['featured-projects', 'skills-desk', 'more-from-newsroom'],
    featuredProjectOrder: ['taskpilot', 'crudeflow', 'cropchain', 'legal-ease'],
    newsroomOrder: ['careerz', 'share-it'],
    leadStoryTarget: '/technology',
  },
  {
    id: 'creative',
    label: 'Creative Edition',
    shortLabel: 'Creative',
    bannerSubtitle: 'Design Craft, Storytelling, Photography & Product Thinking',
    editorialNote:
      'Spotlights creative expression, editorial craft, community media, and human-centered builds.',
    frontPageOrder: [
      'cover-story',
      'sunday-column',
      'featured-projects',
      'more-from-newsroom',
      'achievements-clippings',
      'journey-line',
      'skills-desk',
      'classifieds',
    ],
    emphasizedBlocks: ['cover-story', 'sunday-column', 'more-from-newsroom'],
    featuredProjectOrder: ['taskpilot', 'legal-ease', 'crudeflow', 'cropchain'],
    newsroomOrder: ['careerz', 'share-it'],
    leadStoryTarget: '/sunday-column',
  },
  {
    id: 'personal',
    label: 'Personal Edition',
    shortLabel: 'Personal',
    bannerSubtitle: 'The Story Behind the Code, Journey Milestones & Reflections',
    editorialNote:
      'Centers the Cover Story, Journey Line stations, and personal notes from The Sunday Column.',
    frontPageOrder: [
      'cover-story',
      'journey-line',
      'sunday-column',
      'achievements-clippings',
      'featured-projects',
      'skills-desk',
      'more-from-newsroom',
      'classifieds',
    ],
    emphasizedBlocks: ['cover-story', 'journey-line', 'sunday-column'],
    featuredProjectOrder: ['taskpilot', 'crudeflow', 'legal-ease', 'cropchain'],
    newsroomOrder: ['careerz', 'share-it'],
    leadStoryTarget: '/cover-story',
  },
  {
    id: 'project',
    label: 'Project Edition',
    shortLabel: 'Project',
    bannerSubtitle: 'Complete Newsroom Index of Flagship & Applied Builds',
    editorialNote:
      'Brings all six engineering builds and project dispatches to the top of the Front Page.',
    frontPageOrder: [
      'featured-projects',
      'more-from-newsroom',
      'achievements-clippings',
      'skills-desk',
      'cover-story',
      'journey-line',
      'classifieds',
      'sunday-column',
    ],
    emphasizedBlocks: ['featured-projects', 'more-from-newsroom', 'achievements-clippings'],
    featuredProjectOrder: ['taskpilot', 'crudeflow', 'cropchain', 'legal-ease'],
    newsroomOrder: ['careerz', 'share-it'],
    leadStoryTarget: '/technology',
  },
];

export const DEFAULT_EDITION: EditionConfig = EDITIONS[0];

export function getEditionConfig(id: EditionId): EditionConfig {
  return EDITIONS.find((edition) => edition.id === id) ?? DEFAULT_EDITION;
}
