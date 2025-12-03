'use client';

import { useWorkspace } from '@/lib/useWorkspace';
import { useState } from 'react';

type AIMode = 'summarize' | 'rewrite' | 'explain' | 'convert_to_json';

interface AIAction {
  mode: AIMode;
  label: string;
  description: string;
}

const aiActions: AIAction[] = [
  { mode: 'summarize', label: 'Summarize', description: 'Create a concise summary' },
  { mode: 'rewrite', label: 'Rewrite', description: 'Rewrite more clearly' },
  { mode: 'explain', label: 'Explain', description: 'Explain in simple terms' },
  { mode: 'convert_to_json', label: 'Convert to JSON', description: 'Structure as JSON' },
];

export default function AISidebar() {
  const { text, result, setResult, isLoading, setLoading } = useWorkspace();
  const [error, setError] = useState<string>('');

  const handleTransform = async (mode: AIMode) => {
    if (!text.trim()) {
      setError('Please enter some text first');
      return;
    }

    setError('');
    setLoading(true);
    setResult('');

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text, mode }),
      });

      if (!response.ok) {
        throw new Error('Failed to transform text');
      }

      const data = await response.json();
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to transform text');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">AI Actions</h2>

      <div className="space-y-3 mb-6">
        {aiActions.map((action) => (
          <button
            key={action.mode}
            onClick={() => handleTransform(action.mode)}
            disabled={isLoading}
            className="w-full text-left p-4 rounded-lg border border-gray-300
              hover:border-blue-500 hover:bg-blue-50 transition-all
              disabled:opacity-50 disabled:cursor-not-allowed
              group"
          >
            <div className="font-semibold text-gray-800 group-hover:text-blue-700">
              {action.label}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {action.description}
            </div>
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {isLoading && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
            <p className="text-sm text-blue-600">Processing...</p>
          </div>
        </div>
      )}

      {result && (
        <div className="flex-1 flex flex-col">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Result:</h3>
          <div className="flex-1 p-4 bg-gray-50 border border-gray-300 rounded-lg overflow-auto">
            <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800">
              {result}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
