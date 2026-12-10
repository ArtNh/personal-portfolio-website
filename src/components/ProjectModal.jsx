import React, { useState, useEffect, useCallback } from 'react';

const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);
const PrevIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);
const NextIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M9 5l7 7-7 7" />
  </svg>
);
const MaximizeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);
const MinimizeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 14h6v-6M20 10h-6v6M14 10l7-7M10 14l-7 7" />
  </svg>
);

export default function ProjectModal({ project, onClose }) {
  const [idx, setIdx] = useState(0);
  const [full, setFull] = useState(false);
  const plates = project.plates || [];
  const plate = plates[idx] || {};

  const prev = useCallback(() => setIdx((i) => Math.max(0, i - 1)), []);
  const next = useCallback(
    () => setIdx((i) => Math.min(plates.length - 1, i + 1)),
    [plates.length]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'Escape') {
        if (full) setFull(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, full, onClose]);

  // 弹窗打开时锁住背景滚动
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-slate-900/55 backdrop-blur-sm animate-fade-in-up"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`relative w-full bg-white border border-slate-300 overflow-hidden shadow-2xl flex flex-col ${
          full ? 'max-w-none h-screen' : 'max-w-[1180px] h-[90vh]'
        }`}
      >
        {/* 顶栏 */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
              <span className="w-1.5 h-1.5 bg-[#c8102e]" />
              DWG_{project.id} · {project.year} · {project.site}
            </div>
            <h3 className="font-sans font-black text-[17px] sm:text-[20px] tracking-tight text-slate-900 truncate mt-1">
              {project.titleFull}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setFull(!full)}
              className="hidden md:flex p-2 border border-slate-200 bg-white hover:border-slate-400 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
              title={full ? 'EXIT / 退出全屏' : 'FULLSCREEN / 全屏'}
            >
              {full ? <MinimizeIcon /> : <MaximizeIcon />}
            </button>
            <button
              onClick={onClose}
              className="p-2 border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
              title="CLOSE / 关闭 (Esc)"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* 主体 */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row">
          {/* 图纸区 */}
          <div className="relative flex-1 min-h-[38vh] bg-[#f2f1ed] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-slate-200">
            <img
              key={plate.image}
              src={`/projects/${plate.image}`}
              alt={`${project.title} — ${plate.label}`}
              className="max-h-full max-w-full h-full w-auto object-contain p-3"
            />
            {idx > 0 && (
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 border border-slate-300 hover:border-[#c8102e] text-slate-600 hover:text-[#c8102e] transition-colors cursor-pointer"
                title="上一张 (←)"
              >
                <PrevIcon />
              </button>
            )}
            {idx < plates.length - 1 && (
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 border border-slate-300 hover:border-[#c8102e] text-slate-600 hover:text-[#c8102e] transition-colors cursor-pointer"
                title="下一张 (→)"
              >
                <NextIcon />
              </button>
            )}
            <span className="absolute bottom-3 left-4 font-mono text-[11px] tracking-[0.14em] text-slate-500 bg-white/85 border border-slate-200 px-2 py-1">
              {plate.code} · {idx + 1} / {plates.length}
            </span>
          </div>

          {/* 说明区 */}
          <div className={`w-full md:w-[392px] shrink-0 flex-col min-h-0 bg-white ${full ? 'hidden' : 'flex'}`}>
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#c8102e]">
                {plate.label}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-slate-600 font-light">
                {plate.caption}
              </p>

              {plate.points && (
                <>
                  <h4 className="mt-6 mb-3 font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                    这张图说了什么 / WHAT IT SHOWS
                  </h4>
                  <ul className="space-y-2.5">
                    {plate.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[13px] leading-[1.75] text-slate-700 font-light"
                      >
                        <span className="font-mono text-[11px] text-[#c8102e] pt-[2px] shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h4 className="mt-7 mb-2 font-mono text-[11px] tracking-[0.14em] uppercase text-slate-400">
                项目信息 / CREDITS
              </h4>
              <dl className="border-t border-slate-200">
                {[
                  ['角色', project.role],
                  ['场地', project.site],
                  ['时间', project.year],
                  ['我的工作', project.scope.join(' · ')],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3 py-2 border-b border-slate-100">
                    <dt className="w-[68px] shrink-0 font-mono text-[11px] tracking-[0.1em] text-slate-400 pt-[2px]">
                      {k}
                    </dt>
                    <dd className="text-[13px] leading-relaxed text-slate-700">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 缩略图条 */}
            <div className="shrink-0 px-5 sm:px-6 py-4 border-t border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 overflow-x-auto">
                {plates.map((p, i) => (
                  <button
                    key={p.image}
                    onClick={() => setIdx(i)}
                    className={`relative w-16 h-20 shrink-0 border overflow-hidden bg-white transition-all cursor-pointer ${
                      i === idx
                        ? 'border-[#c8102e] ring-1 ring-[#c8102e]/30'
                        : 'border-slate-300 hover:border-slate-500 opacity-70 hover:opacity-100'
                    }`}
                    title={p.label}
                  >
                    <img
                      src={`/projects/${p.image}`}
                      alt={p.code}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute bottom-0 left-0 right-0 bg-white/85 font-mono text-[10px] text-center text-slate-500">
                      {i + 1}
                    </span>
                  </button>
                ))}
                <div className="ml-auto pl-3 text-right shrink-0">
                  <p className="font-mono text-[11px] tracking-[0.1em] text-slate-400 uppercase">
                    点缩略图切换
                  </p>
                  <p className="font-mono text-[10px] text-slate-300 mt-1">← → 翻页 · Esc 关闭</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
