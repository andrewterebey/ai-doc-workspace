'use client';

import { useWorkspace } from '@/lib/useWorkspace';
import { useState } from 'react';

export default function ResultDisplay() {
  const { result, isLoading } = useWorkspace();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="h-full flex flex-col min-h-0">
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-800">Result</h2>
        {result && (
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors flex items-center gap-2"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        )}
      </div>

      {isLoading && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4 flex-shrink-0">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
            <p className="text-sm text-blue-600">Processing...</p>
          </div>
        </div>
      )}

      {result ? (
        <div className="flex-1 min-h-0 overflow-hidden">
          <div className="h-full p-4 bg-gray-50 border border-gray-300 rounded-lg overflow-y-auto overflow-x-hidden">
            <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 break-words">
              {result}
            </pre>
          </div>
        </div>
      ) : !isLoading && (
        <div className="flex-1 min-h-0 flex items-center justify-center border border-gray-300 border-dashed rounded-lg">
          <p className="text-gray-400 text-center px-4">
            Select an AI action to transform your text.<br />
            Results will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
