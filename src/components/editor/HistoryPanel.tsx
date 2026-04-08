'use client';

import React, { useState } from 'react';
import { History, RotateCcw, Trash2, Save, Clock } from 'lucide-react';
import type { TemplateHistory, EmailTemplate } from '@/types';
import { useEditorStore } from '@/store/editor-store';
import { Button, Input, Modal } from '@/components/ui';
import { formatDateTime } from '@/lib/utils';

interface HistoryPanelProps {
  template: EmailTemplate | null;
}

export function HistoryPanel({ template }: HistoryPanelProps) {
  const { history, saveToHistory, restoreFromHistory } = useEditorStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [snapshotName, setSnapshotName] = useState('');

  const templateHistory = template 
    ? history.filter(h => h.templateId === template.id)
    : [];

  const handleSaveSnapshot = () => {
    if (!snapshotName.trim()) return;
    saveToHistory(snapshotName);
    setSnapshotName('');
    setIsModalOpen(false);
  };

  if (!template) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-sm">Sélectionnez un template pour voir son historique</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Historique</h3>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Save className="w-4 h-4 mr-1" />
          Sauvegarder
        </Button>
      </div>

      {/* History list */}
      {templateHistory.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <History className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-sm">Aucun historique pour ce template</p>
          <p className="text-xs text-gray-400 mt-1">
            Sauvegardez des versions pour pouvoir les restaurer plus tard
          </p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {templateHistory.map((entry) => (
            <HistoryEntry
              key={entry.id}
              entry={entry}
              onRestore={() => restoreFromHistory(entry.id)}
            />
          ))}
        </div>
      )}

      {/* Save modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Sauvegarder une version"
      >
        <div className="space-y-4">
          <Input
            label="Nom de la version"
            value={snapshotName}
            onChange={(e) => setSnapshotName(e.target.value)}
            placeholder="ex: Version de travail, Avant modifications..."
          />
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveSnapshot} disabled={!snapshotName.trim()}>
              Sauvegarder
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

interface HistoryEntryProps {
  entry: TemplateHistory;
  onRestore: () => void;
}

function HistoryEntry({ entry, onRestore }: HistoryEntryProps) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-medium text-gray-900 text-sm">{entry.name}</p>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
            <Clock className="w-3 h-3" />
            <span>{formatDateTime(entry.createdAt)}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            {entry.snapshot.blocks.length} bloc(s)
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRestore}
          title="Restaurer cette version"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
