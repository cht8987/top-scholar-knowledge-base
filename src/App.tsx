import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DocumentViewer } from './components/DocumentViewer';
import { LmsComparisonMatrix } from './components/LmsComparisonMatrix';
import { DOCUMENTS } from './data/knowledgeBaseData';

export function App() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [selectedDocId, setSelectedDocId] = useState<string>(DOCUMENTS[0].id);

  const activeDoc = DOCUMENTS.find((d) => d.id === selectedDocId) || DOCUMENTS[0];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalDocs={DOCUMENTS.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar
            selectedCategoryId={selectedCategoryId}
            setSelectedCategoryId={setSelectedCategoryId}
            selectedDocId={selectedDocId}
            setSelectedDocId={setSelectedDocId}
            searchQuery={searchQuery}
          />
          <DocumentViewer doc={activeDoc} />
        </div>

        {/* LMS 4 Options Matrix Component Banner */}
        <section className="pt-6 border-t border-slate-800">
          <LmsComparisonMatrix />
        </section>
      </main>
    </div>
  );
}

export default App;
