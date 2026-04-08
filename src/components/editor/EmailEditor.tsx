'use client';

import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { 
  Settings, 
  Palette, 
  Download, 
  History, 
  FileText,
  ChevronLeft,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import { useEditorStore } from '@/store/editor-store';
import { BlockPalette } from './BlockPalette';
import { BlockRenderer, BlockPreview } from './BlockRenderer';
import { PropertiesPanel } from './PropertiesPanel';
import { EmailPreview } from './EmailPreview';
import { ThemeSelector } from './ThemeSelector';
import { ExportPanel } from './ExportPanel';
import { HistoryPanel } from './HistoryPanel';
import { Button, Input, Tabs } from '@/components/ui';
import { createBlock } from '@/lib/blocks';
import type { BlockType, EmailBlock } from '@/types';
import { cn } from '@/lib/utils';

type LeftPanelTab = 'blocks' | 'settings';
type RightPanelTab = 'properties' | 'theme' | 'export' | 'history';

export function EmailEditor() {
  const {
    currentTemplate,
    selectedBlockId,
    previewMode,
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    selectBlock,
    updateTemplateSettings,
    setTheme,
    setPreviewMode,
    saveTemplate,
  } = useEditorStore();

  const [leftTab, setLeftTab] = useState<LeftPanelTab>('blocks');
  const [rightTab, setRightTab] = useState<RightPanelTab>('properties');
  const [showPreview, setShowPreview] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const selectedBlock = currentTemplate?.blocks.find(b => b.id === selectedBlockId) || null;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || !currentTemplate) return;

    // Handle new block from palette
    if (String(active.id).startsWith('palette-')) {
      const blockType = active.data.current?.type as BlockType;
      if (blockType) {
        const newBlock = createBlock(blockType);
        const overIndex = currentTemplate.blocks.findIndex(b => b.id === over.id);
        addBlock(newBlock, overIndex >= 0 ? overIndex : undefined);
      }
      return;
    }

    // Handle reordering
    if (active.id !== over.id) {
      const oldIndex = currentTemplate.blocks.findIndex(b => b.id === active.id);
      const newIndex = currentTemplate.blocks.findIndex(b => b.id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        moveBlock(oldIndex, newIndex);
      }
    }
  };

  if (!currentTemplate) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">
            Aucun template sélectionné
          </h2>
          <p className="text-gray-500 mb-4">
            Créez ou sélectionnez un template pour commencer
          </p>
        </div>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="h-full flex flex-col">
        {/* Top toolbar */}
        <div className="flex items-center justify-between px-4 py-2 bg-white border-b">
          <div className="flex items-center gap-4">
            <h1 className="font-semibold text-gray-900">{currentTemplate.name}</h1>
            <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded">
              {currentTemplate.platform === 'wordpress' ? 'WordPress' :
               currentTemplate.platform === 'magento2' ? 'Magento 2' : 'Next.js'}
            </span>
            <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded capitalize">
              {currentTemplate.emailType}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowPreview(!showPreview)}>
              {showPreview ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />}
              {showPreview ? 'Masquer' : 'Afficher'} preview
            </Button>
            <Button variant="outline" size="sm" onClick={saveTemplate}>
              <Save className="w-4 h-4 mr-1" />
              Sauvegarder
            </Button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left panel - Blocks palette & settings */}
          <div className="w-72 bg-white border-r flex flex-col">
            <Tabs
              tabs={[
                { id: 'blocks', label: 'Blocs' },
                { id: 'settings', label: 'Paramètres' },
              ]}
              activeTab={leftTab}
              onChange={(id) => setLeftTab(id as LeftPanelTab)}
            />
            <div className="flex-1 overflow-y-auto p-4">
              {leftTab === 'blocks' && <BlockPalette />}
              {leftTab === 'settings' && (
                <div className="space-y-4">
                  <Input
                    label="Nom du template"
                    value={currentTemplate.name}
                    onChange={(e) => updateTemplateSettings({ name: e.target.value })}
                  />
                  <Input
                    label="Sujet de l'email"
                    value={currentTemplate.subject}
                    onChange={(e) => updateTemplateSettings({ subject: e.target.value })}
                  />
                  <Input
                    label="Preheader"
                    value={currentTemplate.preheader || ''}
                    onChange={(e) => updateTemplateSettings({ preheader: e.target.value })}
                    placeholder="Texte aperçu dans la boîte de réception"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Center - Canvas */}
          <div className="flex-1 flex flex-col overflow-hidden bg-gray-100">
            <div 
              className="flex-1 overflow-y-auto p-6"
              onClick={() => selectBlock(null)}
            >
              <div 
                className="max-w-[600px] mx-auto bg-white shadow-lg min-h-[400px] rounded-lg overflow-hidden"
                style={{ backgroundColor: currentTemplate.theme.colors.background }}
              >
                {currentTemplate.blocks.length === 0 ? (
                  <div className="h-96 flex items-center justify-center border-2 border-dashed border-gray-300 m-4 rounded-lg">
                    <div className="text-center text-gray-400">
                      <p className="mb-2">Glissez ou cliquez sur un bloc pour l&apos;ajouter</p>
                      <p className="text-sm">Ou utilisez un template prédéfini</p>
                    </div>
                  </div>
                ) : (
                  <SortableContext
                    items={currentTemplate.blocks.map(b => b.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-2 p-4">
                      {currentTemplate.blocks.map((block) => (
                        <BlockRenderer
                          key={block.id}
                          block={block}
                          theme={currentTemplate.theme}
                          isSelected={selectedBlockId === block.id}
                          onSelect={() => selectBlock(block.id)}
                          onDelete={() => deleteBlock(block.id)}
                          onDuplicate={() => {
                            const newBlock = { ...block, id: crypto.randomUUID() };
                            const index = currentTemplate.blocks.findIndex(b => b.id === block.id);
                            addBlock(newBlock, index + 1);
                          }}
                        />
                      ))}
                    </div>
                  </SortableContext>
                )}
              </div>
            </div>
          </div>

          {/* Preview panel */}
          {showPreview && (
            <div className="w-[450px] border-l">
              <EmailPreview
                template={currentTemplate}
                mode={previewMode}
                onModeChange={setPreviewMode}
              />
            </div>
          )}

          {/* Right panel - Properties */}
          <div className="w-80 bg-white border-l flex flex-col">
            <Tabs
              tabs={[
                { id: 'properties', label: 'Propriétés' },
                { id: 'theme', label: 'Thème' },
                { id: 'export', label: 'Export' },
                { id: 'history', label: 'Historique' },
              ]}
              activeTab={rightTab}
              onChange={(id) => setRightTab(id as RightPanelTab)}
            />
            <div className="flex-1 overflow-y-auto p-4">
              {rightTab === 'properties' && (
                <PropertiesPanel 
                  block={selectedBlock} 
                  variables={currentTemplate.variables}
                />
              )}
              {rightTab === 'theme' && (
                <ThemeSelector
                  selectedTheme={currentTemplate.theme}
                  onSelectTheme={setTheme}
                />
              )}
              {rightTab === 'export' && (
                <ExportPanel template={currentTemplate} />
              )}
              {rightTab === 'history' && (
                <HistoryPanel template={currentTemplate} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Drag overlay */}
      <DragOverlay>
        {activeId && currentTemplate && (
          <div className="opacity-80 shadow-xl rounded-lg overflow-hidden">
            {String(activeId).startsWith('palette-') ? (
              <div className="p-4 bg-white border rounded-lg">
                Nouveau bloc
              </div>
            ) : (
              <div className="p-2 bg-white">
                <BlockPreview
                  block={currentTemplate.blocks.find(b => b.id === activeId)!}
                  theme={currentTemplate.theme}
                />
              </div>
            )}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
