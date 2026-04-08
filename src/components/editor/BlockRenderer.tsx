'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  Layout, 
  Type, 
  MousePointer, 
  Image, 
  Minus, 
  MoveVertical,
  Columns,
  FileText,
  Share2,
  ShoppingBag,
  Maximize,
  GripVertical,
  Trash2,
  Copy,
  Settings
} from 'lucide-react';
import type { EmailBlock, BlockType, Theme } from '@/types';
import { cn } from '@/lib/utils';

const blockIcons: Record<BlockType, React.ElementType> = {
  header: Layout,
  text: Type,
  button: MousePointer,
  image: Image,
  divider: Minus,
  spacer: MoveVertical,
  columns: Columns,
  footer: FileText,
  social: Share2,
  product: ShoppingBag,
  hero: Maximize,
};

interface BlockRendererProps {
  block: EmailBlock;
  theme: Theme;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

export function BlockRenderer({ 
  block, 
  theme, 
  isSelected, 
  onSelect, 
  onDelete,
  onDuplicate 
}: BlockRendererProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const IconComponent = blockIcons[block.type] || Layout;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative group border-2 rounded-lg transition-all',
        isSelected 
          ? 'border-blue-500 shadow-lg' 
          : 'border-transparent hover:border-gray-300',
        isDragging && 'shadow-xl'
      )}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Block controls */}
      <div 
        className={cn(
          'absolute -top-3 left-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10',
          isSelected && 'opacity-100'
        )}
      >
        {/* Drag handle */}
        <div
          {...attributes}
          {...listeners}
          className="bg-white border border-gray-200 rounded p-1 cursor-grab active:cursor-grabbing shadow-sm"
        >
          <GripVertical className="w-4 h-4 text-gray-400" />
        </div>
        
        {/* Block type indicator */}
        <div className="bg-white border border-gray-200 rounded px-2 py-1 text-xs font-medium text-gray-600 shadow-sm flex items-center gap-1">
          <IconComponent className="w-3 h-3" />
          <span className="capitalize">{block.type}</span>
        </div>
      </div>

      {/* Block actions */}
      <div 
        className={cn(
          'absolute -top-3 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10',
          isSelected && 'opacity-100'
        )}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDuplicate();
          }}
          className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50 shadow-sm"
          title="Dupliquer"
        >
          <Copy className="w-4 h-4 text-gray-500" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="bg-white border border-gray-200 rounded p-1 hover:bg-red-50 hover:border-red-200 shadow-sm"
          title="Supprimer"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </button>
      </div>

      {/* Block preview */}
      <div className="p-4">
        <BlockPreview block={block} theme={theme} />
      </div>
    </div>
  );
}

interface BlockPreviewProps {
  block: EmailBlock;
  theme: Theme;
}

export function BlockPreview({ block, theme }: BlockPreviewProps) {
  const { type, content, style } = block;

  const containerStyle: React.CSSProperties = {
    backgroundColor: style.backgroundColor || 'transparent',
    padding: style.padding || '0',
    textAlign: style.textAlign || 'left',
  };

  switch (type) {
    case 'header':
      return (
        <div style={containerStyle} className="text-center">
          {content.logoUrl && (
            <img 
              src={content.logoUrl} 
              alt={content.logoAlt || 'Logo'} 
              className="h-12 mx-auto mb-2"
            />
          )}
          {content.title && (
            <h1 
              style={{ fontFamily: theme.fonts.heading, color: theme.colors.text }}
              className="text-2xl font-bold"
            >
              {content.title}
            </h1>
          )}
          {content.subtitle && (
            <p 
              style={{ fontFamily: theme.fonts.body, color: theme.colors.muted }}
              className="text-sm mt-1"
            >
              {content.subtitle}
            </p>
          )}
        </div>
      );

    case 'text':
      const textClasses = {
        heading1: 'text-2xl font-bold',
        heading2: 'text-xl font-bold',
        heading3: 'text-lg font-semibold',
        paragraph: 'text-base',
      };
      return (
        <div style={containerStyle}>
          <p 
            style={{ 
              fontFamily: content.variant?.startsWith('heading') ? theme.fonts.heading : theme.fonts.body,
              color: style.color || theme.colors.text 
            }}
            className={textClasses[content.variant as keyof typeof textClasses] || textClasses.paragraph}
          >
            {content.text || 'Texte...'}
          </p>
        </div>
      );

    case 'button':
      const buttonStyles: Record<string, React.CSSProperties> = {
        primary: { backgroundColor: theme.colors.primary, color: '#fff' },
        secondary: { backgroundColor: theme.colors.secondary, color: '#fff' },
        outline: { backgroundColor: 'transparent', color: theme.colors.primary, border: `2px solid ${theme.colors.primary}` },
      };
      return (
        <div style={containerStyle} className="text-center">
          <button
            style={{
              ...buttonStyles[content.variant || 'primary'],
              fontFamily: theme.fonts.body,
              borderRadius: theme.borderRadius,
              padding: '10px 24px',
            }}
            className="font-medium"
          >
            {content.text || 'Cliquez ici'}
          </button>
        </div>
      );

    case 'image':
      return (
        <div style={containerStyle}>
          <img 
            src={content.src || 'https://via.placeholder.com/600x300'} 
            alt={content.alt || 'Image'} 
            className="w-full rounded"
            style={{ maxWidth: content.width || '100%' }}
          />
        </div>
      );

    case 'divider':
      return (
        <div style={containerStyle}>
          <hr 
            style={{ 
              borderColor: content.color || theme.colors.muted,
              borderWidth: content.width || '1px',
              borderStyle: content.style || 'solid',
            }}
          />
        </div>
      );

    case 'spacer':
      return (
        <div style={{ height: content.height || '20px', ...containerStyle }} className="bg-gray-100/50 border border-dashed border-gray-300 flex items-center justify-center">
          <span className="text-xs text-gray-400">{content.height || '20px'}</span>
        </div>
      );

    case 'social':
      return (
        <div style={containerStyle} className="flex justify-center gap-3">
          {(content.networks || []).map((network: { name: string; url: string }, index: number) => (
            <div 
              key={index}
              className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600"
            >
              {network.name.charAt(0).toUpperCase()}
            </div>
          ))}
        </div>
      );

    case 'product':
      return (
        <div style={containerStyle} className="text-center">
          <img 
            src={content.imageUrl || 'https://via.placeholder.com/200'} 
            alt={content.name} 
            className="w-32 h-32 object-cover mx-auto rounded mb-2"
          />
          <h3 
            style={{ fontFamily: theme.fonts.heading, color: theme.colors.text }}
            className="font-bold"
          >
            {content.name || 'Produit'}
          </h3>
          <p 
            style={{ color: theme.colors.primary }}
            className="text-lg font-bold"
          >
            {content.price || '0.00€'}
          </p>
          {content.description && (
            <p 
              style={{ color: theme.colors.muted }}
              className="text-sm mt-1"
            >
              {content.description}
            </p>
          )}
          {content.buttonText && (
            <button
              style={{
                backgroundColor: theme.colors.primary,
                color: '#fff',
                fontFamily: theme.fonts.body,
                borderRadius: theme.borderRadius,
              }}
              className="mt-3 px-4 py-2 text-sm font-medium"
            >
              {content.buttonText}
            </button>
          )}
        </div>
      );

    case 'hero':
      return (
        <div 
          style={{
            ...containerStyle,
            backgroundColor: content.backgroundColor || theme.colors.primary,
            backgroundImage: content.backgroundImage ? `url(${content.backgroundImage})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            minHeight: '200px',
          }}
          className="flex flex-col items-center justify-center text-center text-white py-10"
        >
          <h1 
            style={{ fontFamily: theme.fonts.heading }}
            className="text-3xl font-bold mb-2"
          >
            {content.title || 'Titre Hero'}
          </h1>
          {content.subtitle && (
            <p className="text-lg opacity-90 mb-4">{content.subtitle}</p>
          )}
          {content.buttonText && (
            <button
              style={{
                backgroundColor: '#fff',
                color: content.backgroundColor || theme.colors.primary,
                borderRadius: theme.borderRadius,
              }}
              className="px-6 py-2 font-medium"
            >
              {content.buttonText}
            </button>
          )}
        </div>
      );

    case 'footer':
      return (
        <div 
          style={{ ...containerStyle, backgroundColor: style.backgroundColor || '#f5f5f5' }}
          className="text-center py-4"
        >
          {content.companyName && (
            <p 
              style={{ color: theme.colors.muted, fontFamily: theme.fonts.body }}
              className="font-medium"
            >
              {content.companyName}
            </p>
          )}
          {content.address && (
            <p 
              style={{ color: theme.colors.muted, fontFamily: theme.fonts.body }}
              className="text-sm"
            >
              {content.address}
            </p>
          )}
          {content.unsubscribeUrl && (
            <a 
              href="#" 
              style={{ color: theme.colors.primary }}
              className="text-sm underline mt-2 inline-block"
            >
              {content.unsubscribeText || 'Se désabonner'}
            </a>
          )}
          {content.copyright && (
            <p 
              style={{ color: theme.colors.muted }}
              className="text-xs mt-2"
            >
              {content.copyright}
            </p>
          )}
        </div>
      );

    default:
      return (
        <div className="p-4 bg-gray-100 rounded text-center text-gray-500">
          Bloc {type}
        </div>
      );
  }
}
