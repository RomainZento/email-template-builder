'use client';

import React, { useState } from 'react';
import { 
  Plus, 
  FileText, 
  Trash2, 
  Copy, 
  Search,
  FolderOpen,
  MoreVertical
} from 'lucide-react';
import type { EmailTemplate, Platform, EmailType } from '@/types';
import { useEditorStore } from '@/store/editor-store';
import { Button, Input, Select, Modal, Card, Badge } from '@/components/ui';
import { templatePresets, getPresetsForPlatform } from '@/lib/template-presets';
import { defaultThemes } from '@/lib/themes';
import { platformVariables } from '@/lib/variables';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { v4 as uuidv4 } from 'uuid';

interface TemplateListProps {
  onSelectTemplate: () => void;
}

export function TemplateList({ onSelectTemplate }: TemplateListProps) {
  const { templates, currentTemplate, createTemplate, loadTemplate, deleteTemplate, duplicateTemplate } = useEditorStore();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPresetModalOpen, setIsPresetModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'all'>('all');

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || template.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  const handleSelectTemplate = (id: string) => {
    loadTemplate(id);
    onSelectTemplate();
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes Templates</h1>
            <p className="text-sm text-gray-500 mt-1">
              {templates.length} template(s)
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsPresetModalOpen(true)}>
              <FolderOpen className="w-4 h-4 mr-2" />
              Utiliser un modèle
            </Button>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nouveau template
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value as Platform | 'all')}
            options={[
              { value: 'all', label: 'Toutes les plateformes' },
              { value: 'wordpress', label: 'WordPress' },
              { value: 'magento2', label: 'Magento 2' },
              { value: 'nextjs', label: 'Next.js' },
            ]}
            className="w-48"
          />
        </div>
      </div>

      {/* Template list */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">
              {templates.length === 0 ? 'Aucun template' : 'Aucun résultat'}
            </h3>
            <p className="text-gray-500 mb-4">
              {templates.length === 0 
                ? 'Créez votre premier template ou utilisez un modèle prédéfini'
                : 'Essayez de modifier vos filtres de recherche'}
            </p>
            {templates.length === 0 && (
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Créer un template
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                isActive={currentTemplate?.id === template.id}
                onSelect={() => handleSelectTemplate(template.id)}
                onDelete={() => deleteTemplate(template.id)}
                onDuplicate={() => duplicateTemplate(template.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create template modal */}
      <CreateTemplateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={(platform, emailType, name) => {
          createTemplate(platform, emailType, name);
          setIsCreateModalOpen(false);
          onSelectTemplate();
        }}
      />

      {/* Preset modal */}
      <PresetModal
        isOpen={isPresetModalOpen}
        onClose={() => setIsPresetModalOpen(false)}
        onSelectPreset={(preset) => {
          // Create template from preset
          const template: EmailTemplate = {
            id: uuidv4(),
            name: preset.name,
            description: preset.description,
            platform: preset.platform,
            emailType: preset.emailType,
            subject: preset.subject,
            preheader: preset.preheader,
            blocks: preset.blocks.map(b => ({ ...b, id: uuidv4() })),
            theme: defaultThemes[0],
            variables: platformVariables[preset.platform],
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          useEditorStore.setState(state => ({
            currentTemplate: template,
            templates: [...state.templates, template],
          }));
          
          setIsPresetModalOpen(false);
          onSelectTemplate();
        }}
      />
    </div>
  );
}

interface TemplateCardProps {
  template: EmailTemplate;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

function TemplateCard({ template, isActive, onSelect, onDelete, onDuplicate }: TemplateCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const platformColors = {
    wordpress: 'bg-blue-100 text-blue-800',
    magento2: 'bg-orange-100 text-orange-800',
    nextjs: 'bg-purple-100 text-purple-800',
  };

  const typeColors = {
    transactional: 'bg-green-100 text-green-800',
    marketing: 'bg-pink-100 text-pink-800',
    notification: 'bg-yellow-100 text-yellow-800',
  };

  return (
    <Card
      className={cn(
        'relative transition-all cursor-pointer',
        isActive && 'ring-2 ring-blue-500'
      )}
      onClick={onSelect}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{template.name}</h3>
            <p className="text-sm text-gray-500 truncate mt-0.5">
              {template.subject || '(Pas de sujet)'}
            </p>
          </div>
          <div className="relative ml-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1 rounded hover:bg-gray-100"
            >
              <MoreVertical className="w-5 h-5 text-gray-400" />
            </button>
            {showMenu && (
              <>
                <div 
                  className="fixed inset-0 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(false);
                  }}
                />
                <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border py-1 z-20 w-36">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicate();
                      setShowMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4" />
                    Dupliquer
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete();
                      setShowMenu(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className={cn('px-2 py-0.5 text-xs font-medium rounded', platformColors[template.platform])}>
            {template.platform === 'wordpress' ? 'WordPress' :
             template.platform === 'magento2' ? 'Magento 2' : 'Next.js'}
          </span>
          <span className={cn('px-2 py-0.5 text-xs font-medium rounded capitalize', typeColors[template.emailType])}>
            {template.emailType}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{template.blocks.length} bloc(s)</span>
          <span>Modifié le {formatDate(template.updatedAt)}</span>
        </div>
      </div>
    </Card>
  );
}

interface CreateTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (platform: Platform, emailType: EmailType, name: string) => void;
}

function CreateTemplateModal({ isOpen, onClose, onCreate }: CreateTemplateModalProps) {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState<Platform>('nextjs');
  const [emailType, setEmailType] = useState<EmailType>('transactional');

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreate(platform, emailType, name);
    setName('');
    setPlatform('nextjs');
    setEmailType('transactional');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nouveau template">
      <div className="space-y-4">
        <Input
          label="Nom du template"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="ex: Confirmation de commande"
        />
        <Select
          label="Plateforme"
          value={platform}
          onChange={(e) => setPlatform(e.target.value as Platform)}
          options={[
            { value: 'wordpress', label: 'WordPress / WooCommerce' },
            { value: 'magento2', label: 'Magento 2' },
            { value: 'nextjs', label: 'Next.js' },
          ]}
        />
        <Select
          label="Type d'email"
          value={emailType}
          onChange={(e) => setEmailType(e.target.value as EmailType)}
          options={[
            { value: 'transactional', label: 'Transactionnel' },
            { value: 'marketing', label: 'Marketing' },
            { value: 'notification', label: 'Notification' },
          ]}
        />
        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={onClose}>Annuler</Button>
          <Button onClick={handleCreate} disabled={!name.trim()}>Créer</Button>
        </div>
      </div>
    </Modal>
  );
}

interface PresetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (preset: typeof templatePresets[0]) => void;
}

function PresetModal({ isOpen, onClose, onSelectPreset }: PresetModalProps) {
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'all'>('all');

  const filteredPresets = filterPlatform === 'all' 
    ? templatePresets 
    : templatePresets.filter(p => p.platform === filterPlatform);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Choisir un modèle">
      <div className="space-y-4">
        <Select
          label="Filtrer par plateforme"
          value={filterPlatform}
          onChange={(e) => setFilterPlatform(e.target.value as Platform | 'all')}
          options={[
            { value: 'all', label: 'Toutes les plateformes' },
            { value: 'wordpress', label: 'WordPress' },
            { value: 'magento2', label: 'Magento 2' },
            { value: 'nextjs', label: 'Next.js' },
          ]}
        />
        
        <div className="max-h-96 overflow-y-auto space-y-2">
          {filteredPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="w-full p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{preset.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{preset.description}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0 ml-4">
                  <Badge variant="info">
                    {preset.platform === 'wordpress' ? 'WP' :
                     preset.platform === 'magento2' ? 'M2' : 'NJS'}
                  </Badge>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={onClose}>Annuler</Button>
        </div>
      </div>
    </Modal>
  );
}
