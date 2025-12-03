'use client';

import { useWorkspace } from '@/lib/useWorkspace';

export default function EditorPane() {
  const { text, setText } = useWorkspace();

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Document Editor</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here, or upload a file..."
        className="flex-1 w-full p-4 border border-gray-300 rounded-lg
          focus:ring-2 focus:ring-blue-500 focus:border-transparent
          resize-none font-mono text-sm text-gray-900"
      />
      <div className="mt-2 text-xs text-gray-700">
        {text.length} characters
      </div>
    </div>
  );
}
