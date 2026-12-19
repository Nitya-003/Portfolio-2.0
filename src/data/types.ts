export type ThemeMode = 'day' | 'evening';

export type EditionId = 'technology' | 'creative' | 'personal' | 'project';

export type FrontPageBlockId =
  | 'cover-story'
  | 'featured-projects'
  | 'more-from-newsroom'
  | 'skills-desk'
  | 'achievements-clippings'
  | 'journey-line'
  | 'sunday-column'
  | 'classifieds';

export type ContentStatus = 'verified' | 'todo' | 'confirm';

export interface TextField {
  text: string;
  status: ContentStatus;
  todoLabel?: string;
}

export interface IssueInfo {
  newspaperName: string;
  issueNumber: TextField;
  publicationDate: string;
  establishedLabel: string;
  weatherNote: string;
  priceLabel: string;
  locationLabel: string;
}

export interface ProfileData {
  name: string;
  role: string;
  email: string;
  github: string;
  linkedin: string;
  tagline: string;
  frontPageHeadline: string;
  intro: string;
}

export interface BeyondScreenItem {
  id: string;
  label: string;
  status: ContentStatus;
  todoLabel?: string;
}

export interface AboutData {
  shortBio: string;
  educationSummary: string;
  beyondTheScreen: BeyondScreenItem[];
  personalPhilosophyQuote?: TextField;
  firstProgrammingExperience?: TextField;
  futureAspirations?: TextField;
}

export interface ProjectArchitecture {
  overview?: TextField;
  workflowSteps: TextField[];
}

export interface ProjectChallenge {
  challenge: TextField;
  solution: TextField;
}

export interface ProjectScreenshot {
  id: string;
  imagePath?: string;
  caption: TextField;
  alt: string;
}

export interface ProjectItem {
  id: string;
  tier: 'featured' | 'newsroom';
  title: string;
  kicker: string;
  headline: string;
  intro: TextField;
  problem: TextField;
  objectives: TextField[];
  features: TextField[];
  tech: TextField[];
  mlHighlights?: string[];
  safetyHighlights?: string[];
  dataNote?: string;
  architecture: ProjectArchitecture;
  challenges: ProjectChallenge[];
  github: TextField;
  live?: TextField;
  screenshots: ProjectScreenshot[];
  artKeyword: string;
}

export interface SkillEntry {
  name: string;
  status: ContentStatus;
  description: TextField;
  usageNote?: TextField;
  projectIds?: string[];
  todoLabel?: string;
}

export interface SkillDesk {
  id: string;
  title: string;
  deskCode: string;
  skills: SkillEntry[];
}

export type AchievementGroupId =
  | 'hackathons'
  | 'programs'
  | 'events'
  | 'open-source'
  | 'academic';

export type AchievementDisplayKind = 'certificate' | 'clipping' | 'photo';

export type AchievementCategory =
  | 'Hackathon'
  | 'Fellowship'
  | 'Writing'
  | 'Leadership'
  | 'Apprenticeship'
  | 'Scholarship'
  | 'Open Source'
  | 'Event'
  | 'Academic';

export interface AchievementItem {
  id: string;
  title: string;
  org: string;
  year?: TextField;
  detail?: TextField;
  certificateImage?: TextField;
  category: AchievementCategory;
  group: AchievementGroupId;
  displayKind: AchievementDisplayKind;
  surfaceAsClipping: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period?: TextField;
  summary?: string;
  url?: string;
  kind: 'internship' | 'role' | 'open-source' | 'community' | 'apprenticeship';
}

export interface EducationEntry {
  id: string;
  credential: string;
  institution: string;
  period: string;
  score?: string;
}

export interface JourneyStation {
  id: string;
  stationNumber: number;
  period: string;
  title: string;
  highlights: TextField[];
}

export interface SundayColumnItem {
  id: string;
  title: string;
  body: TextField;
}

export interface SundayPhotoFrame {
  id: string;
  imagePath?: string;
  alt: string;
  caption: TextField;
}

export interface SundayColumnData {
  kicker: string;
  title: string;
  subtitle: string;
  journalIntroNote: string;
  characterCaption: string;
  bookshelfHeading: string;
  bookshelfCaption: string;
  photosHeading: string;
  photoDropHint: string;
  favoriteBooks: TextField[];
  photos: SundayPhotoFrame[];
  items: SundayColumnItem[];
}

export interface ClassifiedsPageCopy {
  kicker: string;
  headline: string;
  deck: string;
  adColumnsHeading: string;
  copyEmailLabel: string;
  emailCopiedLabel: string;
  resumeButtonLabel: string;
  envelopeOpenPrompt: string;
  envelopeOpenedLabel: string;
  letterSalutation: string;
  letterBody: string;
  letterSignoff: string;
  formHeading: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  thankYouTitle: string;
  thankYouBody: string;
  dispatchSentStamp: string;
  adBoxPrefix: string;
  fallbackMailtoLabel: string;
  resetFormLabel: string;
  validation: {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
  };
}

export interface ClassifiedNotice {
  id: string;
  heading: string;
  body: TextField;
  actionLabel?: string;
  href?: string;
}

export interface EditionConfig {
  id: EditionId;
  label: string;
  shortLabel: string;
  bannerSubtitle: string;
  editorialNote: string;
  frontPageOrder: FrontPageBlockId[];
  emphasizedBlocks: FrontPageBlockId[];
  featuredProjectOrder: string[];
  newsroomOrder: string[];
  leadStoryTarget: string;
}

export interface SectionRoute {
  path: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
}

export type SearchGroupKey =
  | 'section'
  | 'project'
  | 'skill'
  | 'achievement'
  | 'journey';

export interface SearchDocument {
  id: string;
  title: string;
  section: string;
  group: SearchGroupKey;
  route: string;
  excerpt: string;
  keywords: string[];
}

export interface UiCopy {
  todoBadgeText: string;
  confirmBadgePrefix: string;
  skipToContent: string;
  skipIntro: string;
  loadingPage: string;
  searchButtonLabel: string;
  searchModalLabel: string;
  searchPlaceholder: string;
  searchNoResults: string;
  searchKeyboardHint: string;
  searchGroupLabels: {
    section: string;
    project: string;
    skill: string;
    achievement: string;
    journey: string;
  };
  closeLabel: string;
  printLabel: string;
  dayThemeLabel: string;
  eveningThemeLabel: string;
  pauseAnimationsLabel: string;
  resumeAnimationsLabel: string;
  editionLabel: string;
  tickerBadge: string;
  tickerAriaLabel: string;
  tickerPauseLabel: string;
  tickerResumeLabel: string;
  tickerPauseButtonText: string;
  tickerPlayButtonText: string;
  navAriaLabel: string;
  mobileMenuButtonLabel: string;
  mobileMenuTitle: string;
  mobileBottomNavLabel: string;
  mobileNavItems: {
    path: string;
    label: string;
    icon: 'front' | 'tech' | 'skills' | 'journey' | 'contact';
  }[];
  moreFromNewsroomTitle: string;
  backToTechnologyLabel: string;
  notFoundTitle: string;
  notFoundBody: string;
  returnHomeLabel: string;
  articleNotFoundTitle: string;
  bylinePrefix: string;
  footerColophon: string;
  secretEggTriggerLabel: string;
  secretEggSpeech: string;
  secretEggTitle: string;
  secretEggBody: string;
  printEdition: {
    projectsHeading: string;
    skillsHeading: string;
    achievementsHeading: string;
    contactHeading: string;
  };
}

export interface FrontPageCopy {
  heroKicker: string;
  heroAnnotation: string;
  heroStampLabel: string;
  heroStampSublabel: string;
  heroCtaProjects: string;
  heroCtaAbout: string;
  heroCtaContact: string;
  heroCtaGithub: string;
  editionBadgePrefix: string;
  spotlightBadge: string;
  coverStoryKicker: string;
  coverStoryTitle: string;
  coverStoryCta: string;
  featuredTechKicker: string;
  featuredProjectBoxLabel: string;
  featuredProjectReadMore: string;
  featuredProjectRepoLabel: string;
  moreInTechHeading: string;
  moreInTechCta: string;
  newsroomBriefsHeading: string;
  achievementHighlightKicker: string;
  achievementHighlightTitle: string;
  achievementStampLabel: string;
  achievementStampSub: string;
  achievementHighlightCta: string;
  sundayTeaserKicker: string;
  sundayTeaserCta: string;
  skillsPreviewKicker: string;
  skillsPreviewTitle: string;
  skillsPreviewCta: string;
  journeyPreviewKicker: string;
  journeyPreviewTitle: string;
  journeyPreviewCta: string;
  classifiedsPreviewKicker: string;
  classifiedsPreviewTitle: string;
  classifiedsPreviewCta: string;
}

export interface CoverStoryCopy {
  kicker: string;
  headline: string;
  deck: string;
  readTime: string;
  portraitCaption: string;
  marginNote: string;
  atAGlanceTitle: string;
  glanceNameLabel: string;
  glanceStudyingLabel: string;
  glanceProgramsLabel: string;
  glanceInternshipLabel: string;
  glanceProgramsValue: string;
  glanceInternshipValue: string;
  beyondScreenTitle: string;
  beyondScreenSubtitle: string;
  sections: {
    introHeading: string;
    educationHeading: string;
    technicalHeading: string;
    technicalSummary: string;
    firstCodeLabel: string;
    philosophyHeading: string;
    journeyHeading: string;
    journeySummary: string;
    aspirationsHeading: string;
  };
  nextLinksHeading: string;
  ctaProjects: string;
  ctaJourney: string;
  ctaSunday: string;
}

export interface TechnologyPageCopy {
  kicker: string;
  headline: string;
  deck: string;
  readFullStory: string;
  quickViewLabel: string;
  quickViewCloseLabel: string;
  leadBadge: string;
  moreFromNewsroomKicker: string;
  moreFromNewsroomHeading: string;
  article: {
    readTime: string;
    viewOnGithub: string;
    liveDemo: string;
    shareLabel: string;
    copiedLabel: string;
    dataNoteLabel: string;
    problemHeading: string;
    objectivesHeading: string;
    featuresHeading: string;
    safetyHighlightsLabel: string;
    mlHighlightsLabel: string;
    techStackHeading: string;
    techGroups: {
      frontend: string;
      backend: string;
      aiMl: string;
      dataSecurityInfra: string;
    };
    architectureHeading: string;
    workflowCaption: string;
    screenshotsHeading: string;
    screenshotDropHintPrefix: string;
    challengesHeading: string;
    challengeLabel: string;
    solutionLabel: string;
    previousStoryLabel: string;
    nextStoryLabel: string;
    paginationLabel: string;
  };
}

export interface SkillsPageCopy {
  kicker: string;
  headline: string;
  deck: string;
  confirmMarkerLabel: string;
  usageLabel: string;
  usageTodoText: string;
  relatedProjectsLabel: string;
  showAllNotesLabel: string;
  hideAllNotesLabel: string;
  interactionHint: string;
}

export interface AchievementsPageCopy {
  kicker: string;
  headline: string;
  deck: string;
  scrapbookHint: string;
  openItemLabel: string;
  closeModalLabel: string;
  prevItemLabel: string;
  nextItemLabel: string;
  modalOrgLabel: string;
  modalDateLabel: string;
  modalDetailLabel: string;
  modalCertificateLabel: string;
  modalKeyboardHint: string;
  groups: {
    id: AchievementGroupId;
    title: string;
    kicker: string;
  }[];
}

export interface JourneyPageCopy {
  kicker: string;
  headline: string;
  deck: string;
  scenicViewLabel: string;
  listViewLabel: string;
  prevStationLabel: string;
  nextStationLabel: string;
  stationPrefix: string;
  milestonesLabel: string;
  keyboardHint: string;
  experienceSectionKicker: string;
  experienceSectionHeading: string;
  articleLinkLabel: string;
}

export interface DesignTokenSwatch {
  name: string;
  hex: string;
  cssVar: string;
}

export interface DesignPreviewCopy {
  pageTitle: string;
  kicker: string;
  headline: string;
  deck: string;
  dayThemeHeading: string;
  dayThemeSubhead: string;
  nightThemeHeading: string;
  nightThemeSubhead: string;
  swatchesHeading: string;
  typographyHeading: string;
  rulesHeading: string;
  columnsHeading: string;
  componentsHeading: string;
  actionsHeading: string;
  sampleMasthead: string;
  sampleHeadline: string;
  sampleKicker: string;
  sampleReadTime: string;
  sampleDropCapLead: string;
  sampleColumnTwo: string;
  sampleQuoteAttribution: string;
  sampleCaption: string;
  sampleClippingKicker: string;
  sampleClippingTitle: string;
  sampleClippingBody: string;
  sampleStampCircular: string;
  sampleStampCircularSub: string;
  sampleStampRect: string;
  sampleButtonPrimary: string;
  sampleButtonSecondary: string;
  sampleButtonGhost: string;
  sampleLinkInternal: string;
  sampleLinkExternal: string;
  daySwatches: DesignTokenSwatch[];
  nightSwatches: DesignTokenSwatch[];
  illustrationsHeading: string;
  characterHeading: string;
  botanicalsHeading: string;
  projectArtHeading: string;
  skillArtHeading: string;
  doodlesHeading: string;
  characterPoses: { id: string; label: string }[];
  botanicalVariants: { id: string; label: string }[];
  skillArtItems: { id: string; label: string }[];
  doodleItems: { id: string; label: string }[];
}
