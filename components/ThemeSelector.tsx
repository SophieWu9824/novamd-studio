import React, { useState } from 'react';
import { ThemeType, ThemeColors } from '../types';
import { themes } from '../services/themeService';
import { Palette, Check } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleThemeSelect = (themeType: ThemeType) => {
    onThemeChange(themeType);
    setIsOpen(false);
  };

  const getThemePreviewColors = (theme: ThemeColors) => {
    return {
      background: theme.background,
      surface: theme.surface,
      text: theme.text,
      accent: theme.accent,
      border: theme.border
    };
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md transition-all text-xs font-medium"
        style={{
          backgroundColor: 'var(--theme-surface)',
          color: 'var(--theme-text-secondary)'
        }}
        title="选择主题"
      >
        <Palette size={14} />
        <span>主题</span>
        <svg 
          width="12" 
          height="12" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {isOpen && (
        <div 
          className="absolute top-full right-0 mt-1 rounded-lg shadow-lg border z-50 overflow-hidden"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
            minWidth: '200px'
          }}
        >
          <div className="p-2">
            {Object.entries(themes).map(([themeType, theme]) => {
              const colors = getThemePreviewColors(theme);
              return (
                <button
                  key={themeType}
                  onClick={() => handleThemeSelect(themeType as ThemeType)}
                  className="w-full flex items-center gap-3 p-2 rounded-md transition-all text-left"
                  style={{
                    backgroundColor: currentTheme === themeType ? 'var(--theme-accent)' : 'transparent',
                    color: currentTheme === themeType ? 'white' : 'var(--theme-text)'
                  }}
                >
                  <div className="flex gap-1">
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: colors.background, borderColor: colors.border || colors.text }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: colors.surface, borderColor: colors.border || colors.text }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: colors.accent, borderColor: colors.border || colors.text }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{theme.name}</div>
                  </div>
                  {currentTheme === themeType && (
                    <Check size={16} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSelector;