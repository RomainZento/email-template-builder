// Types principaux pour l'application Email Template Builder

export type Platform = 'wordpress' | 'magento2' | 'nextjs';

export type EmailType = 'transactional' | 'marketing' | 'notification';

export type BlockType = 
  | 'header'
  | 'text'
  | 'button'
  | 'image'
  | 'divider'
  | 'spacer'
  | 'columns'
  | 'footer'
  | 'social'
  | 'product'
  | 'hero';

export interface Variable {
  id: string;
  name: string;
  key: string;
  defaultValue: string;
  description?: string;
  platform: Platform | 'all';
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
    muted: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  borderRadius: string;
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
}

export interface BlockStyle {
  backgroundColor?: string;
  color?: string;
  padding?: string;
  margin?: string;
  textAlign?: 'left' | 'center' | 'right';
  fontSize?: string;
  fontWeight?: string;
  fontFamily?: string;
  borderRadius?: string;
  border?: string;
}

export interface EmailBlock {
  id: string;
  type: BlockType;
  content: Record<string, any>;
  style: BlockStyle;
  children?: EmailBlock[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  description?: string;
  platform: Platform;
  emailType: EmailType;
  subject: string;
  preheader?: string;
  blocks: EmailBlock[];
  theme: Theme;
  variables: Variable[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TemplateHistory {
  id: string;
  templateId: string;
  name: string;
  snapshot: EmailTemplate;
  createdAt: Date;
}

export interface ExportOptions {
  format: 'html' | 'mjml';
  minify?: boolean;
  includeVariables?: boolean;
  platform: Platform;
}

// Block content types
export interface HeaderBlockContent {
  logoUrl?: string;
  logoAlt?: string;
  title?: string;
  subtitle?: string;
}

export interface TextBlockContent {
  text: string;
  variant?: 'paragraph' | 'heading1' | 'heading2' | 'heading3';
}

export interface ButtonBlockContent {
  text: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export interface ImageBlockContent {
  src: string;
  alt: string;
  href?: string;
  width?: string;
}

export interface DividerBlockContent {
  style?: 'solid' | 'dashed' | 'dotted';
  color?: string;
  width?: string;
}

export interface SpacerBlockContent {
  height: string;
}

export interface SocialBlockContent {
  networks: Array<{
    name: string;
    url: string;
    icon?: string;
  }>;
}

export interface ProductBlockContent {
  name: string;
  price: string;
  imageUrl: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export interface HeroBlockContent {
  backgroundImage?: string;
  backgroundColor?: string;
  title: string;
  subtitle?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export interface FooterBlockContent {
  companyName?: string;
  address?: string;
  unsubscribeText?: string;
  unsubscribeUrl?: string;
  copyright?: string;
}
