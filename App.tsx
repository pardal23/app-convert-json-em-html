import React, { useState, useEffect } from 'react';
import { FileJson, Code, Eye, ArrowRightLeft } from 'lucide-react';
import { Editor } from './components/Editor';
import { PreviewFrame } from './components/PreviewFrame';
import { generateHtmlFromJson } from './utils/htmlGenerator';
import { TabOption } from './types';

// Default example from the prompt
const DEFAULT_JSON = `{
  "imports": ["body", "print", "tablesLogin", "documentsIndex", "html", "app"],
  "documentsIndex": "https://www.bportugal.pt/",
  "request": "execute",
  "approved": true
}`;

export default function App() {
  const [jsonInput, setJsonInput] = useState<string>(DEFAULT_JSON);
  const [htmlOutput, setHtmlOutput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabOption>('preview');

  useEffect(() => {
    try {
      if (!jsonInput.trim()) {
        setHtmlOutput('');
        setError(null);
        return;
      }
      
      const parsed = JSON.parse(jsonInput);
      setError(null);
      const generatedHtml = generateHtmlFromJson(parsed);
      setHtmlOutput(generatedHtml);
    } catch (err) {
      // Don't clear output immediately on error to prevent flashing, but set error state
      if (err instanceof Error) {
        setError(`JSON Error: ${err.message}`);
      } else {
        setError('Invalid JSON format');
      }
    }
  }, [jsonInput]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <ArrowRightLeft size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">JSON to HTML</h1>
              <p className="text-xs text-slate-400 font-mono">Live Converter</p>
            </div>
          </div>
          <div className="text-sm text-slate-400 hidden sm:block">
            TypeScript • React • Tailwind
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-140px)] min-h-[600px]">
          
          {/* Left Column: Input */}
          <section className="flex flex-col h-full">
            <Editor
              title={
                <>
                  <FileJson size={18} className="text-blue-600" />
                  <span>Input JSON</span>
                </>
              }
              value={jsonInput}
              onChange={setJsonInput}
              onClear={() => setJsonInput('')}
              error={error}
              className="h-full"
            />
          </section>

          {/* Right Column: Output */}
          <section className="flex flex-col h-full">
            {/* Tab Navigation */}
            <div className="flex items-center gap-2 mb-3 bg-white p-1 rounded-lg border border-slate-200 w-fit shadow-sm">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === 'preview'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Eye size={16} />
                Live Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === 'code'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Code size={16} />
                Generated HTML
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 relative">
              {activeTab === 'code' ? (
                <Editor
                  title={
                    <>
                      <Code size={18} className="text-purple-600" />
                      <span>HTML Output</span>
                    </>
                  }
                  value={htmlOutput}
                  readOnly
                  className="h-full"
                />
              ) : (
                <PreviewFrame htmlContent={htmlOutput} />
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}