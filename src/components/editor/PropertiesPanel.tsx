'use client';

import React from 'react';
import type { EmailBlock, BlockType, Variable } from '@/types';
import { useEditorStore } from '@/store/editor-store';
import { Input, Textarea, Select, Button } from '@/components/ui';
import { Trash2, X, Plus } from 'lucide-react';
import { blockDefinitions } from '@/lib/blocks';

interface PropertiesPanelProps {
  block: EmailBlock | null;
  variables: Variable[];
}

export function PropertiesPanel({ block, variables }: PropertiesPanelProps) {
  const { updateBlock, deleteBlock, selectBlock } = useEditorStore();

  if (!block) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-sm">Sélectionnez un bloc pour modifier ses propriétés</p>
      </div>
    );
  }

  const handleContentChange = (key: string, value: any) => {
    updateBlock(block.id, {
      content: { ...block.content, [key]: value },
    });
  };

  const handleStyleChange = (key: string, value: any) => {
    updateBlock(block.id, {
      style: { ...block.style, [key]: value },
    });
  };

  const definition = blockDefinitions[block.type];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{definition.label}</h3>
          <p className="text-xs text-gray-500">{definition.description}</p>
        </div>
        <button
          onClick={() => selectBlock(null)}
          className="p-1 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content properties */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Contenu</h4>
        <BlockContentEditor 
          block={block} 
          onChange={handleContentChange}
          variables={variables}
        />
      </div>

      {/* Style properties */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Style</h4>
        <BlockStyleEditor 
          block={block}
          onChange={handleStyleChange}
        />
      </div>

      {/* Variables */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700 border-b pb-2">Variables disponibles</h4>
        <div className="max-h-40 overflow-y-auto">
          {variables.map(variable => (
            <div 
              key={variable.id}
              className="text-xs p-2 bg-gray-50 rounded mb-1 cursor-pointer hover:bg-gray-100"
              onClick={() => {
                navigator.clipboard.writeText(variable.key);
              }}
              title="Cliquez pour copier"
            >
              <code className="text-blue-600">{variable.key}</code>
              <span className="text-gray-500 ml-2">- {variable.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Delete button */}
      <Button
        variant="danger"
        size="sm"
        onClick={() => deleteBlock(block.id)}
        className="w-full"
      >
        <Trash2 className="w-4 h-4 mr-2" />
        Supprimer ce bloc
      </Button>
    </div>
  );
}

interface BlockContentEditorProps {
  block: EmailBlock;
  onChange: (key: string, value: any) => void;
  variables: Variable[];
}

function BlockContentEditor({ block, onChange, variables }: BlockContentEditorProps) {
  const { type, content } = block;

  switch (type) {
    case 'header':
      return (
        <>
          <Input
            label="URL du logo"
            value={content.logoUrl || ''}
            onChange={(e) => onChange('logoUrl', e.target.value)}
            placeholder="https://..."
          />
          <Input
            label="Alt du logo"
            value={content.logoAlt || ''}
            onChange={(e) => onChange('logoAlt', e.target.value)}
          />
          <Input
            label="Titre"
            value={content.title || ''}
            onChange={(e) => onChange('title', e.target.value)}
          />
          <Input
            label="Sous-titre"
            value={content.subtitle || ''}
            onChange={(e) => onChange('subtitle', e.target.value)}
          />
        </>
      );

    case 'text':
      return (
        <>
          <Textarea
            label="Texte"
            value={content.text || ''}
            onChange={(e) => onChange('text', e.target.value)}
            rows={4}
          />
          <Select
            label="Type"
            value={content.variant || 'paragraph'}
            onChange={(e) => onChange('variant', e.target.value)}
            options={[
              { value: 'paragraph', label: 'Paragraphe' },
              { value: 'heading1', label: 'Titre 1' },
              { value: 'heading2', label: 'Titre 2' },
              { value: 'heading3', label: 'Titre 3' },
            ]}
          />
        </>
      );

    case 'button':
      return (
        <>
          <Input
            label="Texte du bouton"
            value={content.text || ''}
            onChange={(e) => onChange('text', e.target.value)}
          />
          <Input
            label="URL"
            value={content.href || ''}
            onChange={(e) => onChange('href', e.target.value)}
            placeholder="https://..."
          />
          <Select
            label="Style"
            value={content.variant || 'primary'}
            onChange={(e) => onChange('variant', e.target.value)}
            options={[
              { value: 'primary', label: 'Principal' },
              { value: 'secondary', label: 'Secondaire' },
              { value: 'outline', label: 'Contour' },
            ]}
          />
        </>
      );

    case 'image':
      return (
        <>
          <Input
            label="URL de l'image"
            value={content.src || ''}
            onChange={(e) => onChange('src', e.target.value)}
            placeholder="https://..."
          />
          <Input
            label="Texte alternatif"
            value={content.alt || ''}
            onChange={(e) => onChange('alt', e.target.value)}
          />
          <Input
            label="Lien (optionnel)"
            value={content.href || ''}
            onChange={(e) => onChange('href', e.target.value)}
            placeholder="https://..."
          />
          <Input
            label="Largeur"
            value={content.width || '100%'}
            onChange={(e) => onChange('width', e.target.value)}
            placeholder="100% ou 300px"
          />
        </>
      );

    case 'divider':
      return (
        <>
          <Select
            label="Style"
            value={content.style || 'solid'}
            onChange={(e) => onChange('style', e.target.value)}
            options={[
              { value: 'solid', label: 'Solide' },
              { value: 'dashed', label: 'Tirets' },
              { value: 'dotted', label: 'Points' },
            ]}
          />
          <Input
            label="Couleur"
            type="color"
            value={content.color || '#e5e5e5'}
            onChange={(e) => onChange('color', e.target.value)}
          />
          <Input
            label="Épaisseur"
            value={content.width || '1px'}
            onChange={(e) => onChange('width', e.target.value)}
            placeholder="1px"
          />
        </>
      );

    case 'spacer':
      return (
        <Input
          label="Hauteur"
          value={content.height || '20px'}
          onChange={(e) => onChange('height', e.target.value)}
          placeholder="20px"
        />
      );

    case 'social':
      const networks = content.networks || [];
      return (
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Réseaux sociaux</p>
          {networks.map((network: { name: string; url: string }, index: number) => (
            <div key={index} className="flex gap-2">
              <Input
                value={network.name}
                onChange={(e) => {
                  const newNetworks = [...networks];
                  newNetworks[index] = { ...network, name: e.target.value };
                  onChange('networks', newNetworks);
                }}
                placeholder="Nom"
                className="flex-1"
              />
              <Input
                value={network.url}
                onChange={(e) => {
                  const newNetworks = [...networks];
                  newNetworks[index] = { ...network, url: e.target.value };
                  onChange('networks', newNetworks);
                }}
                placeholder="URL"
                className="flex-1"
              />
              <button
                onClick={() => {
                  const newNetworks = networks.filter((_: any, i: number) => i !== index);
                  onChange('networks', newNetworks);
                }}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onChange('networks', [...networks, { name: '', url: '' }]);
            }}
          >
            <Plus className="w-4 h-4 mr-1" />
            Ajouter
          </Button>
        </div>
      );

    case 'product':
      return (
        <>
          <Input
            label="Nom du produit"
            value={content.name || ''}
            onChange={(e) => onChange('name', e.target.value)}
          />
          <Input
            label="Prix"
            value={content.price || ''}
            onChange={(e) => onChange('price', e.target.value)}
            placeholder="29.99€"
          />
          <Input
            label="URL de l'image"
            value={content.imageUrl || ''}
            onChange={(e) => onChange('imageUrl', e.target.value)}
          />
          <Textarea
            label="Description"
            value={content.description || ''}
            onChange={(e) => onChange('description', e.target.value)}
          />
          <Input
            label="Texte du bouton"
            value={content.buttonText || ''}
            onChange={(e) => onChange('buttonText', e.target.value)}
          />
          <Input
            label="URL du bouton"
            value={content.buttonUrl || ''}
            onChange={(e) => onChange('buttonUrl', e.target.value)}
          />
        </>
      );

    case 'hero':
      return (
        <>
          <Input
            label="Titre"
            value={content.title || ''}
            onChange={(e) => onChange('title', e.target.value)}
          />
          <Input
            label="Sous-titre"
            value={content.subtitle || ''}
            onChange={(e) => onChange('subtitle', e.target.value)}
          />
          <Input
            label="Couleur de fond"
            type="color"
            value={content.backgroundColor || '#3B82F6'}
            onChange={(e) => onChange('backgroundColor', e.target.value)}
          />
          <Input
            label="Image de fond (URL)"
            value={content.backgroundImage || ''}
            onChange={(e) => onChange('backgroundImage', e.target.value)}
          />
          <Input
            label="Texte du bouton"
            value={content.buttonText || ''}
            onChange={(e) => onChange('buttonText', e.target.value)}
          />
          <Input
            label="URL du bouton"
            value={content.buttonUrl || ''}
            onChange={(e) => onChange('buttonUrl', e.target.value)}
          />
        </>
      );

    case 'footer':
      return (
        <>
          <Input
            label="Nom de l'entreprise"
            value={content.companyName || ''}
            onChange={(e) => onChange('companyName', e.target.value)}
          />
          <Textarea
            label="Adresse"
            value={content.address || ''}
            onChange={(e) => onChange('address', e.target.value)}
          />
          <Input
            label="Texte de désabonnement"
            value={content.unsubscribeText || ''}
            onChange={(e) => onChange('unsubscribeText', e.target.value)}
          />
          <Input
            label="URL de désabonnement"
            value={content.unsubscribeUrl || ''}
            onChange={(e) => onChange('unsubscribeUrl', e.target.value)}
          />
          <Input
            label="Copyright"
            value={content.copyright || ''}
            onChange={(e) => onChange('copyright', e.target.value)}
          />
        </>
      );

    default:
      return <p className="text-sm text-gray-500">Aucune propriété disponible</p>;
  }
}

interface BlockStyleEditorProps {
  block: EmailBlock;
  onChange: (key: string, value: any) => void;
}

function BlockStyleEditor({ block, onChange }: BlockStyleEditorProps) {
  const { style } = block;

  return (
    <>
      <Input
        label="Couleur de fond"
        type="color"
        value={style.backgroundColor || '#ffffff'}
        onChange={(e) => onChange('backgroundColor', e.target.value === '#ffffff' ? undefined : e.target.value)}
      />
      <Input
        label="Couleur du texte"
        type="color"
        value={style.color || '#000000'}
        onChange={(e) => onChange('color', e.target.value === '#000000' ? undefined : e.target.value)}
      />
      <Input
        label="Padding"
        value={style.padding || ''}
        onChange={(e) => onChange('padding', e.target.value)}
        placeholder="10px 20px"
      />
      <Select
        label="Alignement"
        value={style.textAlign || 'left'}
        onChange={(e) => onChange('textAlign', e.target.value)}
        options={[
          { value: 'left', label: 'Gauche' },
          { value: 'center', label: 'Centré' },
          { value: 'right', label: 'Droite' },
        ]}
      />
    </>
  );
}
