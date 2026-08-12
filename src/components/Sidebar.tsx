import React from 'react';
import { CATEGORIES, DOCUMENTS } from '../data/knowledgeBaseData';
import { Building, Compass, FileText, TrendingUp, Database, File } from 'lucide-react';

interface SidebarProps {
  selectedCategoryId: string;
  setSelectedCategoryId: (id: string) => void;
  selectedDocId: string;
  setSelectedDocId: (id: string) => void;
  searchQuery: string;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Building: <Building className="w-4 h-4 text-emerald-400" />,
  Compass: <Compass className="w-4 h-4 text-sky-400" />,
  FileText: <FileText className="w-4 h-4 text-purple-400" />,
  TrendingUp: <TrendingUp className="w-4 h-4 text-amber-400" />,
  Database: <Database className="w-4 h-4 text-rose-400" />,
};

export const Sidebar: React.FC<SidebarProps> = ({
  selectedCategoryId,
  setSelectedCategoryId,
  selectedDocId,
  setSelectedDocId,
  searchQuery,
}) => {
  // Filter docs
  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesCategory = selectedCategoryId === 'all' || doc.categoryId === selectedCategoryId;
    const matchesSearch =
      !searchQuery ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-6">
      
      {/* Category Tabs */}
      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 block mb-1">
          资料分类 (Categories)
        </span>
        <button
          onClick={() => setSelectedCategoryId('all')}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
            selectedCategoryId === 'all'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <span>全部文档 (All Docs)</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950/60 font-mono">
            {DOCUMENTS.length}
          </span>
        </button>

        {CATEGORIES.map((cat) => {
          const count = DOCUMENTS.filter((d) => d.categoryId === cat.id).length;
          const isActive = selectedCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20 font-semibold'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-2 truncate">
                {CATEGORY_ICONS[cat.iconName]}
                <span className="truncate">{cat.name}</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950/60 font-mono ml-2">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Document List in Active Category */}
      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 space-y-2">
        <div className="flex items-center justify-between px-2 mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            文档列表 ({filteredDocs.length})
          </span>
          {searchQuery && (
            <span className="text-[10px] text-emerald-400">过滤搜索中</span>
          )}
        </div>

        {filteredDocs.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500">未检索到匹配的文档</div>
        ) : (
          <div className="space-y-1.5 max-h-[calc(100vh-22rem)] overflow-y-auto pr-1">
            {filteredDocs.map((doc) => {
              const isSelected = selectedDocId === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`p-3 rounded-xl cursor-pointer text-left transition-all border ${
                    isSelected
                      ? 'bg-slate-800 border-emerald-500 shadow-md shadow-emerald-500/10'
                      : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                      <File className="w-3 h-3" /> {doc.status}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{doc.date}</span>
                  </div>

                  <h4 className="text-xs font-bold text-white line-clamp-2 leading-snug">
                    {doc.title}
                  </h4>

                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                    {doc.summary}
                  </p>

                  <div className="flex flex-wrap gap-1 mt-2">
                    {doc.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </aside>
  );
};
