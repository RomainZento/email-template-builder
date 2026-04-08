import type { Theme } from '@/types';

export const defaultThemes: Theme[] = [
  {
    id: 'modern-light',
    name: 'Modern Light',
    colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
      background: '#FFFFFF',
      text: '#1F2937',
      accent: '#F59E0B',
      muted: '#9CA3AF',
    },
    fonts: {
      heading: 'Arial, sans-serif',
      body: 'Arial, sans-serif',
    },
    borderRadius: '8px',
    spacing: {
      small: '8px',
      medium: '16px',
      large: '32px',
    },
  },
  {
    id: 'modern-dark',
    name: 'Modern Dark',
    colors: {
      primary: '#60A5FA',
      secondary: '#A78BFA',
      background: '#1F2937',
      text: '#F9FAFB',
      accent: '#FBBF24',
      muted: '#6B7280',
    },
    fonts: {
      heading: 'Arial, sans-serif',
      body: 'Arial, sans-serif',
    },
    borderRadius: '8px',
    spacing: {
      small: '8px',
      medium: '16px',
      large: '32px',
    },
  },
  {
    id: 'corporate',
    name: 'Corporate',
    colors: {
      primary: '#1E40AF',
      secondary: '#3730A3',
      background: '#F8FAFC',
      text: '#0F172A',
      accent: '#DC2626',
      muted: '#64748B',
    },
    fonts: {
      heading: 'Georgia, serif',
      body: 'Arial, sans-serif',
    },
    borderRadius: '4px',
    spacing: {
      small: '10px',
      medium: '20px',
      large: '40px',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    colors: {
      primary: '#000000',
      secondary: '#374151',
      background: '#FFFFFF',
      text: '#000000',
      accent: '#6B7280',
      muted: '#D1D5DB',
    },
    fonts: {
      heading: 'Helvetica Neue, sans-serif',
      body: 'Helvetica Neue, sans-serif',
    },
    borderRadius: '0px',
    spacing: {
      small: '12px',
      medium: '24px',
      large: '48px',
    },
  },
  {
    id: 'playful',
    name: 'Playful',
    colors: {
      primary: '#EC4899',
      secondary: '#8B5CF6',
      background: '#FDF4FF',
      text: '#581C87',
      accent: '#F59E0B',
      muted: '#C4B5FD',
    },
    fonts: {
      heading: 'Comic Sans MS, cursive',
      body: 'Arial, sans-serif',
    },
    borderRadius: '16px',
    spacing: {
      small: '8px',
      medium: '16px',
      large: '32px',
    },
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    colors: {
      primary: '#059669',
      secondary: '#0891B2',
      background: '#FFFFFF',
      text: '#111827',
      accent: '#F97316',
      muted: '#9CA3AF',
    },
    fonts: {
      heading: 'Arial Black, sans-serif',
      body: 'Arial, sans-serif',
    },
    borderRadius: '6px',
    spacing: {
      small: '8px',
      medium: '16px',
      large: '32px',
    },
  },
  {
    id: 'wordpress-classic',
    name: 'WordPress Classic',
    colors: {
      primary: '#21759B',
      secondary: '#0073AA',
      background: '#F9F9F9',
      text: '#23282D',
      accent: '#D54E21',
      muted: '#72777C',
    },
    fonts: {
      heading: 'Open Sans, sans-serif',
      body: 'Open Sans, sans-serif',
    },
    borderRadius: '4px',
    spacing: {
      small: '10px',
      medium: '20px',
      large: '30px',
    },
  },
  {
    id: 'magento-orange',
    name: 'Magento Orange',
    colors: {
      primary: '#F26322',
      secondary: '#ED8B00',
      background: '#FFFFFF',
      text: '#333333',
      accent: '#006BB4',
      muted: '#999999',
    },
    fonts: {
      heading: 'Open Sans, sans-serif',
      body: 'Open Sans, sans-serif',
    },
    borderRadius: '3px',
    spacing: {
      small: '10px',
      medium: '15px',
      large: '30px',
    },
  },
];

export function getThemeById(id: string): Theme | undefined {
  return defaultThemes.find(theme => theme.id === id);
}
