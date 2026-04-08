'use client';

import React, { useState } from 'react';
import { Download, Copy, Check, Code, FileCode } from 'lucide-react';
import type { EmailTemplate, ExportOptions } from '@/types';
import { exportTemplate, generateMjmlTemplate } from '@/lib/mjml-converter';
import { Button, Select } from '@/components/ui';
import { cn } from '@/lib/utils';

interface ExportPanelProps {
  template: EmailTemplate | null;
}

export function ExportPanel({ template }: ExportPanelProps) {
  const [format, setFormat] = useState<'html' | 'mjml'>('html');
  const [minify, setMinify] = useState(false);
  const [exportedCode, setExportedCode] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!template) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-sm">Sélectionnez ou créez un template pour l&apos;exporter</p>
      </div>
    );
  }

  const handleExport = async () => {
    setLoading(true);
    try {
      const options: ExportOptions = {
        format,
        minify,
        platform: template.platform,
      };
      
      const code = await exportTemplate(template, options);
      setExportedCode(code);
    } catch (error) {
      console.error('Export error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(exportedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const extension = format === 'mjml' ? 'mjml' : 
      template.platform === 'wordpress' ? 'php' :
      template.platform === 'nextjs' ? 'ts' : 'html';
    
    const blob = new Blob([exportedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 mb-4">Exporter le template</h3>
        
        {/* Export options */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Format d&apos;export
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setFormat('html')}
                className={cn(
                  'flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all',
                  format === 'html'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                )}
              >
                <Code className="w-5 h-5" />
                <span className="font-medium">HTML</span>
              </button>
              <button
                onClick={() => setFormat('mjml')}
                className={cn(
                  'flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all',
                  format === 'mjml'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                )}
              >
                <FileCode className="w-5 h-5" />
                <span className="font-medium">MJML</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="minify"
              checked={minify}
              onChange={(e) => setMinify(e.target.checked)}
              className="rounded border-gray-300"
            />
            <label htmlFor="minify" className="text-sm text-gray-700">
              Minifier le code
            </label>
          </div>

          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Plateforme:</strong> {template.platform === 'wordpress' ? 'WordPress' : 
                template.platform === 'magento2' ? 'Magento 2' : 'Next.js'}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              {template.platform === 'wordpress' && 'Export en PHP avec wrappers WordPress/WooCommerce'}
              {template.platform === 'magento2' && 'Export avec syntaxe de variables Magento 2'}
              {template.platform === 'nextjs' && 'Export en TypeScript pour react-email'}
            </p>
          </div>

          <Button onClick={handleExport} disabled={loading} className="w-full">
            {loading ? 'Génération...' : 'Générer le code'}
          </Button>
        </div>
      </div>

      {/* Exported code */}
      {exportedCode && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">Code généré</h4>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1" />
                    Copié!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" />
                    Copier
                  </>
                )}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-1" />
                Télécharger
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-auto max-h-96 text-xs">
              <code>{exportedCode}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
