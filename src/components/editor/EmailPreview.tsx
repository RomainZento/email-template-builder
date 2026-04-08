'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Monitor, Smartphone, RefreshCw } from 'lucide-react';
import type { EmailTemplate } from '@/types';
import { generateMjmlTemplate, mjmlToHtml } from '@/lib/mjml-converter';
import { replaceVariables } from '@/lib/variables';
import { cn } from '@/lib/utils';

interface EmailPreviewProps {
  template: EmailTemplate | null;
  mode: 'desktop' | 'mobile';
  onModeChange: (mode: 'desktop' | 'mobile') => void;
  showVariableValues?: boolean;
}

export function EmailPreview({ 
  template, 
  mode, 
  onModeChange,
  showVariableValues = true 
}: EmailPreviewProps) {
  const [html, setHtml] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate HTML when template changes
  useEffect(() => {
    if (!template || template.blocks.length === 0) {
      setHtml('');
      return;
    }

    const generateHtml = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const mjml = generateMjmlTemplate(template);
        let generatedHtml = await mjmlToHtml(mjml);
        
        // Replace variables with their default values if needed
        if (showVariableValues) {
          generatedHtml = replaceVariables(generatedHtml, template.variables);
        }
        
        setHtml(generatedHtml);
      } catch (err) {
        console.error('Error generating HTML:', err);
        setError('Erreur lors de la génération du preview');
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(generateHtml, 300);
    return () => clearTimeout(debounce);
  }, [template, showVariableValues]);

  if (!template) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">Aucun template sélectionné</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Preview controls */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b">
        <h3 className="font-medium text-gray-700">Prévisualisation</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onModeChange('desktop')}
            className={cn(
              'p-2 rounded-lg transition-colors',
              mode === 'desktop' 
                ? 'bg-blue-100 text-blue-600' 
                : 'text-gray-500 hover:bg-gray-100'
            )}
            title="Vue desktop"
          >
            <Monitor className="w-5 h-5" />
          </button>
          <button
            onClick={() => onModeChange('mobile')}
            className={cn(
              'p-2 rounded-lg transition-colors',
              mode === 'mobile' 
                ? 'bg-blue-100 text-blue-600' 
                : 'text-gray-500 hover:bg-gray-100'
            )}
            title="Vue mobile"
          >
            <Smartphone className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Preview content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="flex justify-center">
          <div 
            className={cn(
              'bg-white shadow-lg transition-all duration-300',
              mode === 'desktop' ? 'w-full max-w-[600px]' : 'w-[375px]'
            )}
          >
            {loading ? (
              <div className="h-96 flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-blue-600 animate-spin" />
              </div>
            ) : error ? (
              <div className="h-96 flex items-center justify-center text-red-500">
                {error}
              </div>
            ) : html ? (
              <iframe
                srcDoc={html}
                className="w-full border-0"
                style={{ minHeight: '600px', height: 'auto' }}
                title="Email Preview"
                sandbox="allow-same-origin"
              />
            ) : (
              <div className="h-96 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <p>Ajoutez des blocs pour voir le preview</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Template info */}
      <div className="px-4 py-2 bg-white border-t text-xs text-gray-500 flex items-center justify-between">
        <span>Sujet: {template.subject || '(non défini)'}</span>
        <span>{template.blocks.length} bloc(s)</span>
      </div>
    </div>
  );
}
