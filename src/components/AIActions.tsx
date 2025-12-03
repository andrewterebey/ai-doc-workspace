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

export default function AIActions() {
  const { text, setResult, setLoading } = useWorkspace();
  const [error, setError] = useState<string>('');

  const handleTransform = async (mode: AIMode) => {
    if (!text.trim()) {
      setError('Please enter some text first');
      setTimeout(() => setError(''), 3000);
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
      setTimeout(() => setError(''), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        AI Actions
      </label>
      <div className="flex flex-wrap gap-2">
        {aiActions.map((action) => (
          <button
            key={action.mode}
            onClick={() => handleTransform(action.mode)}
            title={action.description}
            className="px-4 py-2 rounded-lg border border-gray-300
              hover:border-blue-500 hover:bg-blue-50 transition-all
              font-medium text-sm text-gray-700 hover:text-blue-700
              disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {action.label}
          </button>
        ))}
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
