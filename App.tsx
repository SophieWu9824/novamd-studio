
import React, { useState, useRef, useEffect } from 'react';
import Toolbar from './components/Toolbar';
import { processContentWithAI } from './services/textService';
import { AIAction, ThemeType } from './types';
import { getTheme, applyTheme, loadThemeFromStorage, saveThemeToStorage } from './services/themeService';
import { motion, AnimatePresence } from 'framer-motion';
// Fixed: Added Sparkles to the lucide-react import list
import { Edit3, Eye, Split, Layout, Github, Info, Search, Sparkles } from 'lucide-react';

// Using a custom hook for rendering markdown with support for raw HTML (for styling)
// In a real env, we'd use react-markdown with rehype-raw. 
// For this single-file requirement, we'll create a simple sanitizer/renderer.
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  // Minimal renderer simulation since we can't install external libs easily here
  // In a real project: import ReactMarkdown from 'react-markdown'; import rehypeRaw from 'rehype-raw';
  
  // Basic Regex-based rendering for demonstration
  // WARNING: This is a simplified preview. In production, use a library!
  const renderSimpleMD = (md: string) => {
    let html = md
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-3">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mb-2">$1</h3>')
      .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-purple-500 pl-4 italic my-4 text-gray-400">$1</blockquote>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="max-w-full h-auto rounded-lg my-4" />')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-400 underline" target="_blank">$1</a>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/^\d\. (.*$)/gim, '<li class="ml-4 list-decimal">$1</li>')
      .replace(/```([\s\S]*?)```/g, '<pre class="p-4 rounded-md my-4 font-mono text-sm overflow-x-auto" style="background-color: var(--theme-code)"><code>$1</code></pre>')
      .replace(/`(.*?)`/g, '<code class="px-1 rounded font-mono text-sm" style="background-color: var(--theme-surface)">$1</code>')
      .replace(/\n/g, '<br />');

    return { __html: html };
  };

  return (
    <div 
      className="markdown-body prose prose-invert max-w-none p-8 leading-relaxed selection:bg-purple-500/30"
      style={{ 
        backgroundColor: 'var(--theme-preview)',
        color: 'var(--theme-text)'
      }}
      dangerouslySetInnerHTML={renderSimpleMD(content)}
    />
  );
};

const App: React.FC = () => {
  const [content, setContent] = useState<string>(`# Welcome to NovaMD Studio

This is your professional Markdown workspace. Start typing on the left and see the magic on the right!

## Why NovaMD?
- **AI Powered**: Enhance your writing with advanced text processing.
- **Rich Styling**: Support for <span style="color: #ef4444">Custom</span> <span style="color: #3b82f6">Colors</span> and <span style="background-color: #581c87; padding: 2px 4px; border-radius: 4px;">Backgrounds</span>.
- **Fast & Lightweight**: Built with React and Tailwind CSS.

> "Markdown is the way to write for the web."

### Try some code
\`\`\`javascript
const greeting = "Hello NovaMD!";
console.log(greeting);
\`\`\`

Feel free to use the toolbar above to format your document!
`);
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>('split');
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('dark');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 初始化主题
  useEffect(() => {
    const savedTheme = loadThemeFromStorage();
    setCurrentTheme(savedTheme);
    applyTheme(getTheme(savedTheme));
  }, []);

  // 切换主题
  const handleThemeChange = (themeType: ThemeType) => {
    setCurrentTheme(themeType);
    saveThemeToStorage(themeType);
    applyTheme(getTheme(themeType));
  };

  const handleInsert = (prefix: string, suffix: string = '') => {
    if (!textareaRef.current) return;
    const { selectionStart, selectionEnd } = textareaRef.current;
    const selectedText = content.substring(selectionStart, selectionEnd);
    const newText = 
      content.substring(0, selectionStart) + 
      prefix + selectedText + suffix + 
      content.substring(selectionEnd);
    
    setContent(newText);
    
    // Maintain focus and set selection
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        const newCursorPos = selectionStart + prefix.length + selectedText.length + suffix.length;
        textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);
  };

  const handleAIAction = async (action: AIAction) => {
    setIsProcessingAI(true);
    try {
      const enhanced = await processContentWithAI(content, action);
      setContent(enhanced);
    } catch (err) {
      alert("Failed to process with AI. Please check your network or API key.");
    } finally {
      setIsProcessingAI(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `document_${new Date().getTime()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: 'var(--theme-background)', color: 'var(--theme-text)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b" style={{ backgroundColor: 'var(--theme-header)', borderColor: 'var(--theme-border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Edit3 size={18} className="text-white" />
          </div>
          <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            NovaMD Studio
          </h1>
          <span className="text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold border" style={{ backgroundColor: 'var(--theme-surface)', color: 'var(--theme-text-secondary)', borderColor: 'var(--theme-border)' }}>
            Pro Beta
          </span>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)' }}>
          <button 
            onClick={() => setViewMode('edit')}
            className={`p-1.5 rounded-md transition-all flex items-center gap-2 text-xs font-medium ${viewMode === 'edit' ? 'text-white' : ''}`}
            style={{ 
              backgroundColor: viewMode === 'edit' ? 'var(--theme-accent)' : 'transparent',
              color: viewMode === 'edit' ? 'white' : 'var(--theme-text-secondary)'
            }}
          >
            <Edit3 size={14} />
            Edit
          </button>
          <button 
            onClick={() => setViewMode('split')}
            className={`p-1.5 rounded-md transition-all flex items-center gap-2 text-xs font-medium ${viewMode === 'split' ? 'text-white' : ''}`}
            style={{ 
              backgroundColor: viewMode === 'split' ? 'var(--theme-accent)' : 'transparent',
              color: viewMode === 'split' ? 'white' : 'var(--theme-text-secondary)'
            }}
          >
            <Split size={14} />
            Split
          </button>
          <button 
            onClick={() => setViewMode('preview')}
            className={`p-1.5 rounded-md transition-all flex items-center gap-2 text-xs font-medium ${viewMode === 'preview' ? 'text-white' : ''}`}
            style={{ 
              backgroundColor: viewMode === 'preview' ? 'var(--theme-accent)' : 'transparent',
              color: viewMode === 'preview' ? 'white' : 'var(--theme-text-secondary)'
            }}
          >
            <Eye size={14} />
            Preview
          </button>
        </div>

        <div className="flex items-center gap-4" style={{ color: 'var(--theme-text-secondary)' }}>
           <div className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Autosave On
           </div>
           <Github size={20} className="hover:text-white cursor-pointer transition-colors" />
        </div>
      </header>

      {/* Toolbar */}
      <Toolbar 
        onInsert={handleInsert} 
        onAIAction={handleAIAction}
        onDownload={handleDownload}
        isProcessingAI={isProcessingAI}
        currentTheme={currentTheme}
        onThemeChange={handleThemeChange}
      />

      {/* Editor Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        <AnimatePresence mode="wait">
          {(viewMode === 'edit' || viewMode === 'split') && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={`flex-1 border-r relative flex flex-col transition-all duration-300 ${viewMode === 'edit' ? 'w-full' : 'w-1/2'}`}
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div className="absolute top-2 right-4 text-[10px] font-mono pointer-events-none uppercase tracking-widest z-10" style={{ color: 'var(--theme-text-secondary)' }}>
                EDITOR
              </div>
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                spellCheck={false}
                className="flex-1 w-full p-8 font-mono text-base leading-relaxed resize-none focus:outline-none"
                style={{ 
                  backgroundColor: 'var(--theme-editor)', 
                  color: 'var(--theme-text)',
                  placeholderColor: 'var(--theme-text-secondary)'
                }}
                placeholder="Write your story in Markdown..."
              />
              <div className="p-2 px-6 border-t text-[11px] flex justify-between" style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}>
                <span>WORDS: {content.trim().split(/\s+/).filter(x => x).length}</span>
                <span>LINES: {content.split('\n').length}</span>
                <span>CHARACTERS: {content.length}</span>
              </div>
            </motion.div>
          )}

          {(viewMode === 'preview' || viewMode === 'split') && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex-1 overflow-y-auto custom-scrollbar relative transition-all duration-300 ${viewMode === 'preview' ? 'w-full' : 'w-1/2'}`}
              style={{ backgroundColor: 'var(--theme-preview)' }}
            >
              <div className="absolute top-2 right-4 text-[10px] font-mono pointer-events-none uppercase tracking-widest z-10" style={{ color: 'var(--theme-text-secondary)' }}>
                PREVIEW
              </div>
              <MarkdownRenderer content={content} />
            </motion.div>
          )}
        </AnimatePresence>

        {isProcessingAI && (
          <div className="absolute inset-0 backdrop-blur-sm z-50 flex flex-col items-center justify-center" style={{ backgroundColor: 'var(--theme-background)/60' }}>
            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mb-4"></div>
            <p className="font-medium animate-pulse" style={{ color: 'var(--theme-accent)' }}>Enhancing your content...</p>
          </div>
        )}
      </main>

      {/* Stats Bar / Footer */}
      <footer className="h-10 border-t px-6 flex items-center justify-between text-[11px] font-medium" style={{ backgroundColor: 'var(--theme-header)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-secondary)' }}>
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5"><Layout size={12} /> UTF-8</span>
          <span className="flex items-center gap-1.5"><Info size={12} /> Markdown v2.0</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="flex items-center gap-1.5" style={{ color: 'var(--theme-accent)' }}><Sparkles size={12} /> AI Status: Ready</span>
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <Search size={12} /> Quick Search (Ctrl+F)
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;