'use client';

import { useWorkspace } from '@/lib/useWorkspace';
import { useState } from 'react';

export default function FileUploader() {
  const { setText, setLoading } = useWorkspace();
  const [error, setError] = useState<string>('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['text/plain', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setError('Only .txt and .pdf files are supported');
      return;
    }

    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to extract text from file');
      }

      const data = await response.json();
      setText(data.text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload file');
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="mb-4">
      <label
        htmlFor="file-upload"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Upload File (.txt or .pdf)
      </label>
      <input
        id="file-upload"
        type="file"
        accept=".txt,.pdf"
        onChange={handleFileUpload}
        className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100
          cursor-pointer"
      />
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
