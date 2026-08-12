import React from 'react';
import { Star } from 'lucide-react';

export const LmsComparisonMatrix: React.FC = () => {
  return (
    <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400">20-PLAN 规划重点专题</span>
          <h3 className="text-lg font-bold text-white">LMS 4 种重构方案深度对比矩阵</h3>
          <p className="text-xs text-slate-400">针对 Top Scholar 8,231 名学员与 550+ 门课程的重构架构评测</p>
        </div>
        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold border border-emerald-500/30">
          推荐首选: Option 2 (Rocket LMS)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/80 text-sky-400">
              <th className="p-3">评估维度</th>
              <th className="p-3">Option 1: Moodle 升级</th>
              <th className="p-3 bg-emerald-950/40 text-emerald-300 font-bold border border-emerald-500/40">
                ⭐ Option 2: Rocket LMS 复制
              </th>
              <th className="p-3">Option 3: Custom Next.js 自研</th>
              <th className="p-3">Option 4: SaaS (Teachable等)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            <tr>
              <td className="p-3 font-semibold text-slate-200">上线时间</td>
              <td className="p-3">2 周 (极快)</td>
              <td className="p-3 bg-emerald-950/20 text-emerald-200 font-semibold">4 周 (快)</td>
              <td className="p-3">12 周 (较慢)</td>
              <td className="p-3">3 天 (最快)</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-slate-200">研发与维护成本</td>
              <td className="p-3">低</td>
              <td className="p-3 bg-emerald-950/20 text-emerald-200 font-semibold">中等一次性成本</td>
              <td className="p-3 text-rose-300">高开发与维护成本</td>
              <td className="p-3 text-rose-300">按学员计费，极高</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-slate-200">数据主权与隐私</td>
              <td className="p-3 text-emerald-400">100% 私有化</td>
              <td className="p-3 bg-emerald-950/20 text-emerald-400 font-bold">100% 私有化</td>
              <td className="p-3 text-emerald-400">100% 私有化</td>
              <td className="p-3 text-rose-400">数据锁死在第三方平台</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-slate-200">手机端 UX 体验</td>
              <td className="p-3 text-amber-400">一般 (需装原生 App)</td>
              <td className="p-3 bg-emerald-950/20 text-emerald-300 font-bold">顶级 (现代 Web/PWA)</td>
              <td className="p-3 text-emerald-300">顶级</td>
              <td className="p-3">良好</td>
            </tr>
            <tr>
              <td className="p-3 font-semibold text-slate-200">综合判定</td>
              <td className="p-3">作为 Phase 0 临时过渡</td>
              <td className="p-3 bg-emerald-950/20 text-emerald-300 font-extrabold flex items-center gap-1">
                <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" /> 推荐首选方案
              </td>
              <td className="p-3 text-slate-400">远期考虑</td>
              <td className="p-3 text-rose-400">明确否决排除</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
