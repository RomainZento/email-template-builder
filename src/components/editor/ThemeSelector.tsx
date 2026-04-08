'use client';

import React from 'react';
import { Check } from 'lucide-react';
import type { Theme } from '@/types';
import { defaultThemes } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onSelectTheme: (theme: Theme) => void;
}

export function ThemeSelector({ selectedTheme, onSelectTheme }: ThemeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-gray-700">Thèmes disponibles</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {defaultThemes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onSelectTheme(theme)}
            className={cn(
              'relative p-3 rounded-lg border-2 transition-all text-left',
              selectedTheme.id === theme.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            {/* Selected indicator */}
            {selectedTheme.id === theme.id && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
            
            {/* Theme preview */}
            <div className="flex gap-1 mb-2">
              <div 
                className="w-6 h-6 rounded"
                style={{ backgroundColor: theme.colors.primary }}
                title="Primaire"
              />
              <div 
                className="w-6 h-6 rounded"
                style={{ backgroundColor: theme.colors.secondary }}
                title="Secondaire"
              />
              <div 
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: theme.colors.background }}
                title="Fond"
              />
              <div 
                className="w-6 h-6 rounded"
                style={{ backgroundColor: theme.colors.text }}
                title="Texte"
              />
            </div>
            
            <p className="text-sm font-medium text-gray-900">{theme.name}</p>
          </button>
        ))}
      </div>

      {/* Current theme details */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Thème actuel: {selectedTheme.name}</h4>
        
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-500 mb-1">Couleurs</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(selectedTheme.colors).map(([name, color]) => (
                <div key={name} className="flex items-center gap-1">
                  <div 
                    className="w-4 h-4 rounded border"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs text-gray-600">{name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <p className="text-xs text-gray-500 mb-1">Polices</p>
            <p className="text-xs text-gray-600">
              Titres: {selectedTheme.fonts.heading}
            </p>
            <p className="text-xs text-gray-600">
              Corps: {selectedTheme.fonts.body}
            </p>
          </div>
          
          <div>
            <p className="text-xs text-gray-500 mb-1">Bordures</p>
            <p className="text-xs text-gray-600">
              Rayon: {selectedTheme.borderRadius}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
