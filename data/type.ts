export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
}

export interface HeaderVariantData {
  logo: string;
  logoAlt: string;
  links: NavLink[];
  button: string;
  buttonHref: string;
}

export interface HeaderSection {
  variants: {
    NexOilGasHeader1: HeaderVariantData;
  };
}

export interface BannerVariantData {
  eyebrow: string;
  headingPart1: string;
  headingPart2: string;
  headingHighlight: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
}

export interface BannerSection {
  variants: {
    NexOilGasBanner1: BannerVariantData;
  };
}

export type FocusAreaTone = "green" | "orange";

export type FocusAreaIconName =
  | "GraduationCap"
  | "HeartPulse"
  | "Users"
  | "Sprout"
  | "HandHeart"
  | "Handshake"
  | "Utensils"
  | "Leaf";

export interface FocusAreaItem {
  icon: FocusAreaIconName;
  tone: FocusAreaTone;
  title: string;
  description: string;
}

export interface FocusAreasVariantData {
  badgeText: string;
  headingPart1: string;
  headingHighlight: string;
  items: FocusAreaItem[];
}

export interface FocusAreasSection {
  variants: {
    NexOilGasFocusAreas1: FocusAreasVariantData;
  };
}

export interface AboutStatBadge {
  value: string;
  line1: string;
  line2: string;
}

export interface AboutMissionCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface AboutVariantData {
  badgeText: string;
  headingLine1: string;
  headingLine2Prefix: string;
  headingHighlight: string;
  description: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  stat: AboutStatBadge;
  mission: AboutMissionCard;
}

export interface AboutSectionData {
  variants: {
    NexOilGasAbout1: AboutVariantData;
  };
}

export interface ImpactStatItem {
  icon: FocusAreaIconName;
  tone: FocusAreaTone;
  number: number;
  suffix: string;
  label: string;
}

export interface ImpactStatsVariantData {
  headingLine1: string;
  headingHighlight: string;
  items: ImpactStatItem[];
}

export interface ImpactStatsSectionData {
  variants: {
    NexOilGasImpact1: ImpactStatsVariantData;
  };
}

export interface WhySupportItem {
  icon: FocusAreaIconName;
  title: string;
  description: string;
}

export interface WhySupportVariantData {
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: WhySupportItem[];
}

export interface WhySupportSectionData {
  variants: {
    NexOilGasWhySupport1: WhySupportVariantData;
  };
}

export interface WorkItem {
  image: string;
  imageAlt: string;
  icon: FocusAreaIconName;
  tone: FocusAreaTone;
  title: string;
  description: string;
}

export interface OurWorkVariantData {
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  items: WorkItem[];
}

export interface OurWorkSectionData {
  variants: {
    NexOilGasOurWork1: OurWorkVariantData;
  };
}

export interface GalleryItem {
  image: string;
  alt: string;
}

export interface GalleryVariantData {
  badgeText: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface GallerySectionData {
  variants: {
    NexOilGasGallery1: GalleryVariantData;
  };
}

export type SupportMissionIconName = "GraduationCap" | "HeartPulse" | "Users";

export interface SupportMissionPillar {
  icon: SupportMissionIconName;
  label: string;
}

export interface SupportMissionVariantData {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  headingLine3Prefix: string;
  headingHighlightLine1: string;
  headingHighlightLine2: string;
  description: string;
  image: string;
  imageAlt: string;
  pillars: SupportMissionPillar[];
}

export interface SupportMissionSectionData {
  variants: {
    NexOilGasSupportMission1: SupportMissionVariantData;
  };
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsVariantData {
  badgeText: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface TestimonialsSectionData {
  variants: {
    NexOilGasTestimonials1: TestimonialsVariantData;
  };
}

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "youtube";

export interface VolunteerSocialLink {
  name: string;
  icon: SocialPlatform;
  href: string;
}

export interface VolunteerItem {
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  social: VolunteerSocialLink[];
}

export interface VolunteersVariantData {
  badgeText: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  items: VolunteerItem[];
}

export interface VolunteersSectionData {
  variants: {
    NexOilGasVolunteers1: VolunteersVariantData;
  };
}

export type ContactInfoType = "address" | "email" | "phone";

export interface ContactInfoLine {
  text: string;
  href?: string;
}

export interface ContactInfoItem {
  type: ContactInfoType;
  tone: FocusAreaTone;
  title: string;
  lines: ContactInfoLine[];
}

export interface ContactFormConfig {
  title: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  submitText: string;
  successMessage: string;
}

export interface ContactVariantData {
  badgeText: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitleLine1: string;
  subtitleLine2: string;
  image: string;
  imageAlt: string;
  infoItems: ContactInfoItem[];
  form: ContactFormConfig;
}

export interface ContactSectionData {
  variants: {
    NexOilGasContact1: ContactVariantData;
  };
}

export interface FooterQuickLink {
  name: string;
  href: string;
}

export interface FooterProgramItem {
  icon: FocusAreaIconName;
  name: string;
  href: string;
}

export interface FooterContactItem {
  type: ContactInfoType;
  label: string;
  lines: ContactInfoLine[];
}

export interface FooterVariantData {
  logo: string;
  logoAlt: string;
  description: string;
  social: VolunteerSocialLink[];
  quickLinksTitle: string;
  quickLinks: FooterQuickLink[];
  programsTitle: string;
  programs: FooterProgramItem[];
  contactTitle: string;
  contactItems: FooterContactItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
}

export interface FooterSectionData {
  variants: {
    NexOilGasFooter1: FooterVariantData;
  };
}

export interface SiteSections {
  Header: HeaderSection;
  Banner: BannerSection;
  FocusAreas: FocusAreasSection;
  About: AboutSectionData;
  ImpactStats: ImpactStatsSectionData;
  WhySupportUs: WhySupportSectionData;
  OurWork: OurWorkSectionData;
  Gallery: GallerySectionData;
  SupportMission: SupportMissionSectionData;
  Testimonials: TestimonialsSectionData;
  Volunteers: VolunteersSectionData;
  Contact: ContactSectionData;
  Footer: FooterSectionData;
}

export interface SiteBrandContent {
  sections: SiteSections;
}

export interface ContentData {
  NexOilGas: SiteBrandContent;
}
