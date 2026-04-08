'use client';

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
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
  Maximize
} from 'lucide-react';
import type { BlockType } from '@/types';
import { blockDefinitions, createBlock } from '@/lib/blocks';
import { useEditorStore } from '@/store/editor-store';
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

const blockCategories = {
  'Basique': ['text', 'button', 'image', 'divider', 'spacer'] as BlockType[],
  'Structure': ['header', 'hero', 'columns', 'footer'] as BlockType[],
  'E-commerce': ['product', 'social'] as BlockType[],
};

interface DraggableBlockProps {
  type: BlockType;
}

function DraggableBlock({ type }: DraggableBlockProps) {
  const { addBlock } = useEditorStore();
  const definition = blockDefinitions[type];
  const IconComponent = blockIcons[type];
  
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type, isNew: true },
  });

  const handleClick = () => {
    const newBlock = createBlock(type);
    addBlock(newBlock);
  };

  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      className={cn(
        'w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all text-left',
        isDragging && 'opacity-50 shadow-lg'
      )}
    >
      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <IconComponent className="w-5 h-5 text-blue-600" />
      </div>
      <div className="min-w-0">
        <p className="font-medium text-gray-900 text-sm">{definition.label}</p>
        <p className="text-xs text-gray-500 truncate">{definition.description}</p>
      </div>
    </button>
  );
}

export function BlockPalette() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Blocs disponibles
        </h3>
        <p className="text-xs text-gray-400 mb-4">
          Cliquez ou glissez un bloc pour l&apos;ajouter
        </p>
      </div>

      {Object.entries(blockCategories).map(([category, blocks]) => (
        <div key={category}>
          <h4 className="text-xs font-medium text-gray-600 mb-2">{category}</h4>
          <div className="space-y-2">
            {blocks.map(type => (
              <DraggableBlock key={type} type={type} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
