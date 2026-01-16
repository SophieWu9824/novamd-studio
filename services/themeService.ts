import { ThemeType, ThemeColors } from '../types';

// 定义所有可用的主题
export const themes: Record<ThemeType, ThemeColors> = {
  dark: {
    name: 'Dark',
    background: '#0a0a0a',
    surface: '#141414',
    border: '#262626',
    text: '#ededed',
    textSecondary: '#a0a0a0',
    accent: '#8b5cf6',
    header: '#141414',
    editor: '#0a0a0a',
    preview: '#0a0a0a',
    code: '#1a1a1a'
  },
  blue: {
    name: 'Blue',
    background: '#0f172a',
    surface: '#1e293b',
    border: '#334155',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    accent: '#3b82f6',
    header: '#1e293b',
    editor: '#0f172a',
    preview: '#0f172a',
    code: '#1e293b'
  },
  gray: {
    name: 'Gray',
    background: '#18181b',
    surface: '#27272a',
    border: '#3f3f46',
    text: '#f4f4f5',
    textSecondary: '#a1a1aa',
    accent: '#8b5cf6',
    header: '#27272a',
    editor: '#18181b',
    preview: '#18181b',
    code: '#27272a'
  },
  light: {
    name: 'Light',
    background: '#ffffff',
    surface: '#f8fafc',
    border: '#e2e8f0',
    text: '#1e293b',
    textSecondary: '#64748b',
    accent: '#3b82f6',
    header: '#f8fafc',
    editor: '#ffffff',
    preview: '#ffffff',
    code: '#f1f5f9'
  }
};

// 获取当前主题
export const getTheme = (themeType: ThemeType): ThemeColors => {
  return themes[themeType];
};

// 获取所有可用的主题
export const getAllThemes = (): { type: ThemeType; colors: ThemeColors }[] => {
  return Object.entries(themes).map(([type, colors]) => ({
    type: type as ThemeType,
    colors
  }));
};

// 应用主题到CSS变量
export const applyTheme = (theme: ThemeColors): void => {
  const root = document.documentElement;
  
  root.style.setProperty('--theme-background', theme.background);
  root.style.setProperty('--theme-surface', theme.surface);
  root.style.setProperty('--theme-border', theme.border);
  root.style.setProperty('--theme-text', theme.text);
  root.style.setProperty('--theme-text-secondary', theme.textSecondary);
  root.style.setProperty('--theme-accent', theme.accent);
  root.style.setProperty('--theme-header', theme.header);
  root.style.setProperty('--theme-editor', theme.editor);
  root.style.setProperty('--theme-preview', theme.preview);
  root.style.setProperty('--theme-code', theme.code);
};

// 从本地存储加载主题
export const loadThemeFromStorage = (): ThemeType => {
  const savedTheme = localStorage.getItem('novamd-theme') as ThemeType;
  return savedTheme && themes[savedTheme] ? savedTheme : 'dark';
};

// 保存主题到本地存储
export const saveThemeToStorage = (themeType: ThemeType): void => {
  localStorage.setItem('novamd-theme', themeType);
};