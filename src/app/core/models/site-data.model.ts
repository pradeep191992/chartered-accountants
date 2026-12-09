export type AccentVariant = 'navy' | 'blue' | 'gold';
export type ButtonVariant = 'primary' | 'outline';

export interface BrandInfo {
  monogram: string;
  firmName: string;
  subtitle: string;
  homeRoute: string;
}

export interface NavItem {
  label: string;
  route?: string;
  fragment?: string;
  hasMegaMenu?: boolean;
}

export interface MegaMenuColumn {
  title: string;
  accent: AccentVariant;
  items: {
    label: string;
    route: string;
    queryParams?: Record<string, string>;
    fullWidth?: boolean;
  }[];
}

export interface CtaAction {
  label: string;
  href?: string;
  variant: ButtonVariant;
}

export interface HeaderData {
  brand: BrandInfo;
  navItems: NavItem[];
  cta: CtaAction;
  megaMenuColumns: MegaMenuColumn[];
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  description: string;
  actions: CtaAction[];
  image: {
    src: string;
    alt: string;
  };
}

export interface TrustIndicator {
  value: string;
  label: string;
  tabularNums?: boolean;
}

export interface SectionHeading {
  eyebrow?: string;
  title: string;
  description?: string;
}

export interface JourneyTrack {
  badge: string;
  icon: string;
  title: string;
  description: string;
  items: string[];
  ctaLabel: string;
  ctaRoute: string;
  ctaQueryParams?: Record<string, string>;
  accent: AccentVariant;
}

export interface ClientPathwaysData {
  heading: SectionHeading;
  tracks: JourneyTrack[];
}

export interface ServiceItem {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaRoute?: string;
  topAccent?: AccentVariant;
  fullWidth?: boolean;
}

export interface ServiceCategory {
  id: string;
  label: string;
  accent: AccentVariant;
  services: ServiceItem[];
}

export interface CoreServicesData {
  heading: SectionHeading;
  categories: ServiceCategory[];
}

export interface FeatureCard {
  title: string;
  description: string;
}

export interface AboutSectionData {
  heading: SectionHeading;
  pillars: FeatureCard[];
}

export interface ApproachStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface IndustriesAndApproachData {
  industriesTitle: string;
  industries: string[];
  approachTitle: string;
  approachSteps: ApproachStep[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
}

export interface InsightItem {
  categoryDate: string;
  title: string;
  href?: string;
}

export interface TestimonialsAndInsightsData {
  testimonialsTitle: string;
  testimonials: TestimonialItem[];
  insightsTitle: string;
  insights: InsightItem[];
}

export interface ContactCtaData {
  title: string;
  description: string;
  cta: CtaAction;
}

export interface FooterColumn {
  title: string;
  links: {
    label: string;
    href?: string;
  }[];
}

export interface FooterData {
  firmName: string;
  address: string;
  contact: string;
  columns: FooterColumn[];
}

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

export interface ServiceFilterOption {
  id: 'all' | 'business' | 'individual';
  label: string;
}

export interface ServiceGroupData {
  id: 'business' | 'individual';
  eyebrow: string;
  title: string;
  countLabel: string;
  eyebrowAccent: AccentVariant;
  cardSurface: 'white' | 'subtle';
  defaultTopAccent: AccentVariant;
  services: ServiceItem[];
}

export interface ServicesOverviewData {
  pageTitle: string;
  hero: {
    breadcrumbs: BreadcrumbItem[];
    headline: string;
    description: string;
    image: {
      src: string;
      alt: string;
    };
  };
  filterBar: {
    options: ServiceFilterOption[];
    helperText: string;
  };
  groups: ServiceGroupData[];
}

export interface ServiceDetailScopeItem {
  title: string;
  description: string;
}

export interface ServiceDetailAudienceItem {
  title: string;
  description: string;
  accent: AccentVariant;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface RelatedServiceLink {
  label: string;
  route: string;
}

export interface EnquiryFormConfig {
  eyebrow: string;
  title: string;
  description: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  requirementPlaceholder: string;
  submitLabel: string;
  successMessage: string;
}

export interface ServiceDetailData {
  slug: string;
  pageTitle: string;
  hero: {
    breadcrumbs: BreadcrumbItem[];
    eyebrow: string;
    title: string;
    description: string;
    image: {
      src: string;
      alt: string;
    };
  };
  scopeTitle: string;
  scopeItems: ServiceDetailScopeItem[];
  audienceTitle: string;
  audienceItems: ServiceDetailAudienceItem[];
  processAndDeliverables: {
    title: string;
    processLabel: string;
    processSteps: string[];
    deliverablesLabel: string;
    deliverables: string[];
  };
  faqTitle: string;
  faqs: FaqItem[];
  relatedTitle: string;
  relatedServices: RelatedServiceLink[];
  enquiry: EnquiryFormConfig;
}

export interface SiteData {
  pageTitle: string;
  header: HeaderData;
  hero: HeroData;
  trustIndicators: TrustIndicator[];
  clientPathways: ClientPathwaysData;
  coreServices: CoreServicesData;
  about: AboutSectionData;
  industriesAndApproach: IndustriesAndApproachData;
  testimonialsAndInsights: TestimonialsAndInsightsData;
  contactCta: ContactCtaData;
  footer: FooterData;
  servicesOverview: ServicesOverviewData;
  serviceDetails: Record<string, ServiceDetailData>;
}
