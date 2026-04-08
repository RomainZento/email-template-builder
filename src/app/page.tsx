'use client';

import React, { useState } from 'react';
import { Mail, ChevronLeft, Menu } from 'lucide-react';
import { EmailEditor } from '@/components/editor';
import { TemplateList } from '@/components/TemplateList';
import { useEditorStore } from '@/store/editor-store';
import { cn } from '@/lib/utils';

type View = 'list' | 'editor';

export default function Home() {
  const [view, setView] = useState<View>('list');
  const { currentTemplate } = useEditorStore();

  return (
    <div className="h-screen flex flex-col">
      {/* Navigation */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">Email Builder</span>
          </div>

          {view === 'editor' && currentTemplate && (
            <button
              onClick={() => setView('list')}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Retour aux templates
            </button>
          )}
        </div>

        <nav className="flex items-center gap-1">
          <button
            onClick={() => setView('list')}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              view === 'list'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            )}
          >
            Mes templates
          </button>
          <button
            onClick={() => currentTemplate && setView('editor')}
            disabled={!currentTemplate}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              view === 'editor'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100',
              !currentTemplate && 'opacity-50 cursor-not-allowed'
            )}
          >
            Éditeur
          </button>
        </nav>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-hidden">
        {view === 'list' ? (
          <TemplateList onSelectTemplate={() => setView('editor')} />
        ) : (
          <EmailEditor />
        )}
      </main>
    </div>
  );
}
