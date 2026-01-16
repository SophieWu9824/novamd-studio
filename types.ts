
import React from 'react';

export interface EditorState {
  content: string;
  isSaving: boolean;
  viewMode: 'split' | 'edit' | 'preview';
}

export interface ToolbarAction {
  label: string;
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
}

export type AIAction = 'polish' | 'summarize' | 'expand' | 'fix_grammar';

export type ThemeType = 'dark' | 'blue' | 'gray' | 'light';

export interface ThemeColors {
  name: string;
  background: string;
  surface: string;
  border: string;
  text: string;
  textSecondary: string;
  accent: string;
  header: string;
  editor: string;
  preview: string;
  code: string;
}