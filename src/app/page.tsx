import FileUploader from '@/components/FileUploader';
import EditorPane from '@/components/EditorPane';
import AIActions from '@/components/AIActions';
import ResultDisplay from '@/components/ResultDisplay';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Document Workspace
          </h1>
          <p className="text-gray-600">
            Paste or upload text and transform it with AI
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-240px)]">
            {/* Left side: File upload, AI buttons, and smaller editor */}
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <FileUploader />
                </div>
                <div className="flex-1">
                  <AIActions />
                </div>
              </div>
              <div className="flex-1 min-h-0">
                <EditorPane />
              </div>
            </div>

            {/* Right side: Result display only */}
            <div className="border-l border-gray-200 pl-6 h-full min-h-0 flex flex-col">
              <ResultDisplay />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
