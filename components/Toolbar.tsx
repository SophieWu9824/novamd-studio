
import React from 'react';
import { 
  Bold, Italic, Heading1, Heading2, List, ListOrdered, 
  Link as LinkIcon, Image as ImageIcon, Code, Quote, 
  Type, Palette, Sparkles, Download, FileText
} from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import { ThemeType } from '../types';

interface ToolbarProps {
  onInsert: (prefix: string, suffix?: string) => void;
  onAIAction: (action: 'polish' | 'summarize' | 'expand' | 'fix_grammar') => void;
  onDownload: () => void;
  isProcessingAI: boolean;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  onInsert, 
  onAIAction, 
  onDownload, 
  isProcessingAI, 
  currentTheme, 
  onThemeChange 
}) => {
  const [showColorPicker, setShowColorPicker] = React.useState(false);
  const [showAIBox, setShowAIBox] = React.useState(false);

  const colors = [
    { name: 'Red', hex: '#ef4444' },
    { name: 'Blue', hex: '#3b82f6' },
    { name: 'Green', hex: '#22c55e' },
    { name: 'Yellow', hex: '#eab308' },
    { name: 'Purple', hex: '#a855f7' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'White', hex: '#ffffff' },
  ];

  const bgColors = [
    { name: 'Dark Red', hex: '#7f1d1d' },
    { name: 'Dark Blue', hex: '#1e3a8a' },
    { name: 'Dark Green', hex: '#14532d' },
    { name: 'Dark Purple', hex: '#581c87' },
    { name: 'Gray', hex: '#374151' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 sticky top-0 z-10" style={{ backgroundColor: 'var(--theme-header)', borderBottom: '1px solid var(--theme-border)' }}>
      <div className="flex items-center gap-1 mr-4 pr-4" style={{ borderRight: '1px solid var(--theme-border)' }}>
        <button onClick={() => onInsert('**', '**')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Bold">
          <Bold size={18} />
        </button>
        <button onClick={() => onInsert('*', '*')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Italic">
          <Italic size={18} />
        </button>
        <button onClick={() => onInsert('# ')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="H1">
          <Heading1 size={18} />
        </button>
        <button onClick={() => onInsert('## ')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="H2">
          <Heading2 size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 pr-4" style={{ borderRight: '1px solid var(--theme-border)' }}>
        <button onClick={() => onInsert('- ')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Unordered List">
          <List size={18} />
        </button>
        <button onClick={() => onInsert('1. ')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Ordered List">
          <ListOrdered size={18} />
        </button>
        <button onClick={() => onInsert('> ')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Quote">
          <Quote size={18} />
        </button>
        <button onClick={() => onInsert('```\n', '\n```')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Code Block">
          <Code size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 pr-4" style={{ borderRight: '1px solid var(--theme-border)' }}>
        <button onClick={() => onInsert('[', '](https://)')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Link">
          <LinkIcon size={18} />
        </button>
        <button onClick={() => onInsert('![alt](', ')')} className="p-2 rounded-md transition-colors hover-opacity" style={{ color: 'var(--theme-text-secondary)' }} title="Image">
          <ImageIcon size={18} />
        </button>
      </div>

      <div className="flex items-center gap-1 mr-4 pr-4" style={{ borderRight: '1px solid var(--theme-border)' }}>
        <ThemeSelector currentTheme={currentTheme} onThemeChange={onThemeChange} />
      </div>

      <div className="relative flex items-center gap-1 mr-4 border-r border-[#262626] pr-4">
        <button 
          onClick={() => setShowColorPicker(!showColorPicker)} 
          className={`p-2 hover:bg-[#262626] rounded-md transition-colors ${showColorPicker ? 'bg-[#262626]' : ''}`} 
          title="Text Styling"
        >
          <Type size={18} />
        </button>
        
        {showColorPicker && (
          <div className="absolute top-full mt-2 left-0 bg-[#1a1a1a] border border-[#333] p-3 rounded-lg shadow-2xl z-50 w-64 animate-in fade-in slide-in-from-top-1">
            <p className="text-xs text-gray-400 mb-2 uppercase font-bold tracking-wider">Font Color</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {colors.map(c => (
                <button 
                  key={c.hex}
                  onClick={() => {
                    onInsert(`<span style="color: ${c.hex}">`, '</span>');
                    setShowColorPicker(false);
                  }}
                  className="w-6 h-6 rounded-full border border-white/10 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400 mb-2 uppercase font-bold tracking-wider">Background Color</p>
            <div className="flex flex-wrap gap-2">
              {bgColors.map(c => (
                <button 
                  key={c.hex}
                  onClick={() => {
                    onInsert(`<span style="background-color: ${c.hex}; padding: 2px 4px; border-radius: 4px;">`, '</span>');
                    setShowColorPicker(false);
                  }}
                  className="w-6 h-6 rounded-full border border-white/10 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative flex items-center gap-1">
        <button 
          disabled={isProcessingAI}
          onClick={() => setShowAIBox(!showAIBox)}
          className={`flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-md transition-all text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          <Sparkles size={16} />
          {isProcessingAI ? 'AI Processing...' : 'AI Magic'}
        </button>

        {showAIBox && !isProcessingAI && (
          <div className="absolute top-full mt-2 left-0 bg-[#1a1a1a] border border-[#333] p-1 rounded-lg shadow-2xl z-50 w-48 animate-in fade-in slide-in-from-top-1">
            <button 
              onClick={() => { onAIAction('polish'); setShowAIBox(false); }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-[#262626] rounded-md transition-colors flex items-center gap-2"
            >
              Professional Polish
            </button>
            <button 
              onClick={() => { onAIAction('summarize'); setShowAIBox(false); }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-[#262626] rounded-md transition-colors flex items-center gap-2"
            >
              Summarize Content
            </button>
            <button 
              onClick={() => { onAIAction('expand'); setShowAIBox(false); }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-[#262626] rounded-md transition-colors flex items-center gap-2"
            >
              Expand Details
            </button>
            <button 
              onClick={() => { onAIAction('fix_grammar'); setShowAIBox(false); }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-[#262626] rounded-md transition-colors flex items-center gap-2"
            >
              Fix Grammar & Typos
            </button>
          </div>
        )}

        <button 
          onClick={onDownload}
          className="ml-auto flex items-center gap-2 px-3 py-1.5 bg-[#262626] hover:bg-[#333] rounded-md transition-all text-sm font-medium"
        >
          <Download size={16} />
          Download .md
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
