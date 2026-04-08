import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { 
  EmailTemplate, 
  EmailBlock, 
  Theme, 
  Platform, 
  EmailType,
  TemplateHistory,
  Variable 
} from '@/types';
import { defaultThemes } from '@/lib/themes';
import { platformVariables } from '@/lib/variables';

interface EditorState {
  // Current template
  currentTemplate: EmailTemplate | null;
  selectedBlockId: string | null;
  
  // Templates list
  templates: EmailTemplate[];
  history: TemplateHistory[];
  
  // UI state
  previewMode: 'desktop' | 'mobile';
  showVariables: boolean;
  
  // Actions
  createTemplate: (platform: Platform, emailType: EmailType, name: string) => void;
  loadTemplate: (id: string) => void;
  saveTemplate: () => void;
  deleteTemplate: (id: string) => void;
  duplicateTemplate: (id: string) => void;
  
  // Block actions
  addBlock: (block: EmailBlock, index?: number) => void;
  updateBlock: (id: string, updates: Partial<EmailBlock>) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (fromIndex: number, toIndex: number) => void;
  selectBlock: (id: string | null) => void;
  
  // Template settings
  updateTemplateSettings: (updates: Partial<EmailTemplate>) => void;
  setTheme: (theme: Theme) => void;
  
  // Variables
  addVariable: (variable: Omit<Variable, 'id'>) => void;
  updateVariable: (id: string, updates: Partial<Variable>) => void;
  deleteVariable: (id: string) => void;
  
  // History
  saveToHistory: (name: string) => void;
  restoreFromHistory: (historyId: string) => void;
  
  // UI actions
  setPreviewMode: (mode: 'desktop' | 'mobile') => void;
  toggleVariables: () => void;
}

export const useEditorStore = create<EditorState>()(
  persist(
    (set, get) => ({
      currentTemplate: null,
      selectedBlockId: null,
      templates: [],
      history: [],
      previewMode: 'desktop',
      showVariables: false,

      createTemplate: (platform, emailType, name) => {
        const template: EmailTemplate = {
          id: uuidv4(),
          name,
          platform,
          emailType,
          subject: '',
          preheader: '',
          blocks: [],
          theme: defaultThemes[0],
          variables: platformVariables[platform],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        set(state => ({
          currentTemplate: template,
          templates: [...state.templates, template],
          selectedBlockId: null,
        }));
      },

      loadTemplate: (id) => {
        const template = get().templates.find(t => t.id === id);
        if (template) {
          set({ currentTemplate: { ...template }, selectedBlockId: null });
        }
      },

      saveTemplate: () => {
        const { currentTemplate, templates } = get();
        if (!currentTemplate) return;
        
        const updatedTemplate = {
          ...currentTemplate,
          updatedAt: new Date(),
        };
        
        set({
          currentTemplate: updatedTemplate,
          templates: templates.map(t => 
            t.id === updatedTemplate.id ? updatedTemplate : t
          ),
        });
      },

      deleteTemplate: (id) => {
        set(state => ({
          templates: state.templates.filter(t => t.id !== id),
          currentTemplate: state.currentTemplate?.id === id ? null : state.currentTemplate,
          history: state.history.filter(h => h.templateId !== id),
        }));
      },

      duplicateTemplate: (id) => {
        const template = get().templates.find(t => t.id === id);
        if (!template) return;
        
        const newTemplate: EmailTemplate = {
          ...template,
          id: uuidv4(),
          name: `${template.name} (copie)`,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        set(state => ({
          templates: [...state.templates, newTemplate],
        }));
      },

      addBlock: (block, index) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          const blocks = [...state.currentTemplate.blocks];
          const newBlock = { ...block, id: uuidv4() };
          
          if (index !== undefined) {
            blocks.splice(index, 0, newBlock);
          } else {
            blocks.push(newBlock);
          }
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              blocks,
              updatedAt: new Date(),
            },
            selectedBlockId: newBlock.id,
          };
        });
      },

      updateBlock: (id, updates) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          const blocks = state.currentTemplate.blocks.map(block =>
            block.id === id ? { ...block, ...updates } : block
          );
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              blocks,
              updatedAt: new Date(),
            },
          };
        });
      },

      deleteBlock: (id) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              blocks: state.currentTemplate.blocks.filter(b => b.id !== id),
              updatedAt: new Date(),
            },
            selectedBlockId: state.selectedBlockId === id ? null : state.selectedBlockId,
          };
        });
      },

      moveBlock: (fromIndex, toIndex) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          const blocks = [...state.currentTemplate.blocks];
          const [removed] = blocks.splice(fromIndex, 1);
          blocks.splice(toIndex, 0, removed);
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              blocks,
              updatedAt: new Date(),
            },
          };
        });
      },

      selectBlock: (id) => {
        set({ selectedBlockId: id });
      },

      updateTemplateSettings: (updates) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              ...updates,
              updatedAt: new Date(),
            },
          };
        });
      },

      setTheme: (theme) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              theme,
              updatedAt: new Date(),
            },
          };
        });
      },

      addVariable: (variable) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          const newVariable: Variable = {
            ...variable,
            id: uuidv4(),
          };
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              variables: [...state.currentTemplate.variables, newVariable],
              updatedAt: new Date(),
            },
          };
        });
      },

      updateVariable: (id, updates) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              variables: state.currentTemplate.variables.map(v =>
                v.id === id ? { ...v, ...updates } : v
              ),
              updatedAt: new Date(),
            },
          };
        });
      },

      deleteVariable: (id) => {
        set(state => {
          if (!state.currentTemplate) return state;
          
          return {
            currentTemplate: {
              ...state.currentTemplate,
              variables: state.currentTemplate.variables.filter(v => v.id !== id),
              updatedAt: new Date(),
            },
          };
        });
      },

      saveToHistory: (name) => {
        const { currentTemplate, history } = get();
        if (!currentTemplate) return;
        
        const historyEntry: TemplateHistory = {
          id: uuidv4(),
          templateId: currentTemplate.id,
          name,
          snapshot: { ...currentTemplate },
          createdAt: new Date(),
        };
        
        set({
          history: [historyEntry, ...history].slice(0, 50), // Keep last 50 entries
        });
      },

      restoreFromHistory: (historyId) => {
        const entry = get().history.find(h => h.id === historyId);
        if (!entry) return;
        
        set(state => ({
          currentTemplate: { ...entry.snapshot, updatedAt: new Date() },
          templates: state.templates.map(t =>
            t.id === entry.templateId ? { ...entry.snapshot, updatedAt: new Date() } : t
          ),
        }));
      },

      setPreviewMode: (mode) => {
        set({ previewMode: mode });
      },

      toggleVariables: () => {
        set(state => ({ showVariables: !state.showVariables }));
      },
    }),
    {
      name: 'email-template-builder-storage',
      partialize: (state) => ({
        templates: state.templates,
        history: state.history,
      }),
    }
  )
);
