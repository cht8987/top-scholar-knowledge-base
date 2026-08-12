import React from 'react';
import type { DocumentItem } from '../data/knowledgeBaseData';
import { Calendar, User, FileText, Tag, ShieldCheck } from 'lucide-react';

interface DocumentViewerProps {
  doc: DocumentItem | null;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ doc }) => {
  if (!doc) {
    return (
      <div className="flex-1 glass-panel p-12 rounded-2xl border border-slate-800 text-center flex flex-col items-center justify-center min-h-[500px]">
        <FileText className="w-12 h-12 text-slate-600 mb-3" />
        <h3 className="text-lg font-bold text-slate-300">未选择文档</h3>
        <p className="text-xs text-slate-500 max-w-sm mt-1">请从左侧列表点击文档进行阅览与学习</p>
      </div>
    );
  }

  return (
    <article className="flex-1 glass-panel p-6 md:p-8 rounded-2xl border border-slate-800 space-y-6">
      
      {/* Document Header Metadata */}
      <div className="border-b border-slate-800 pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {doc.filename}
            </span>
            <span className="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">
              版本: {doc.status}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {doc.date}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> {doc.author}
            </span>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          {doc.title}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-slate-500" />
          {doc.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-0.5 rounded-full bg-slate-900 text-emerald-400 border border-slate-800 font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Executive Summary Callout Box */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 text-xs text-slate-200 leading-relaxed">
          <span className="font-bold text-emerald-300 block mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 核心要点提炼 (Executive Summary):
          </span>
          {doc.summary}
        </div>
      </div>

      {/* Render Markdown Content */}
      <div className="doc-content prose prose-invert max-w-none text-slate-300 text-xs md:text-sm">
        {doc.content.split('\n').map((line, i) => {
          if (line.startsWith('# ')) {
            return <h1 key={i}>{line.replace('# ', '')}</h1>;
          }
          if (line.startsWith('## ')) {
            return <h2 key={i}>{line.replace('## ', '')}</h2>;
          }
          if (line.startsWith('### ')) {
            return <h3 key={i}>{line.replace('### ', '')}</h3>;
          }
          if (line.startsWith('> ')) {
            return <blockquote key={i}>{line.replace('> ', '')}</blockquote>;
          }
          if (line.startsWith('- ')) {
            return (
              <li key={i} className="ml-4 list-disc text-slate-300 my-1">
                {line.replace('- ', '')}
              </li>
            );
          }
          if (line.trim() === '---') {
            return <hr key={i} className="my-6 border-slate-800" />;
          }
          if (line.trim() === '') {
            return <div key={i} className="h-2" />;
          }
          return <p key={i}>{line}</p>;
        })}
      </div>

    </article>
  );
};
