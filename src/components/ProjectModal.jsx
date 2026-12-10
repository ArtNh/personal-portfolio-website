import React, { useState, useEffect, useCallback } from 'react';

const CloseIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);
const PrevIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M15 19l-7-7 7-7" />
  </svg>
);
const NextIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M9 5l7 7-7 7" />
  </svg>
);
const ExpandIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);
const ShrinkIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 14h6v-6M20 10h-6v6M14 10l7-7M10 14l-7 7" />
  </svg>
);

/**
 * 图版浏览弹窗：深色展厅式。
 * 左：图版完整显示（不裁切）；右：图注 / 要点 / 项目信息；底部：缩略图。
 */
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

  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-0 sm:p-6 bg-slate-950/80 backdrop-blur-[2px] animate-fade-in-up"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`relative w-full flex flex-col overflow-hidden bg-[#0d0d0f] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,.6)] ${
          full ? 'max-w-none h-screen border-0' : 'max-w-[1280px] h-[92vh]'
        }`}
      >
        {/* 顶栏 */}
        <header className="flex items-center justify-between gap-6 px-4 sm:px-6 h-14 shrink-0 border-b border-white/10">
          <div className="min-w-0 flex items-baseline gap-3 sm:gap-4">
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] text-white/30 uppercase shrink-0">
              DWG_{project.id}
            </span>
            <h2 className="font-sans font-bold text-[15px] sm:text-[17px] text-white/90 tracking-tight truncate">
              {project.titleFull}
            </h2>
            <span className="hidden lg:inline font-mono text-[10px] tracking-[0.12em] text-white/25 uppercase shrink-0">
              {project.year} · {project.site}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setFull(!full)}
              className="hidden md:flex items-center justify-center w-9 h-9 text-white/45 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title={full ? 'EXIT / 退出全屏' : 'FULLSCREEN / 全屏'}
            >
              {full ? <ShrinkIcon /> : <ExpandIcon />}
            </button>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-9 h-9 text-white/45 hover:text-[#c8102e] hover:bg-white/10 transition-colors cursor-pointer"
              title="CLOSE / 关闭 (Esc)"
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        {/* 主体 */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row">
          {/* 图版舞台 */}
          <div className="relative flex-1 min-h-[45vh] bg-[#08080a] flex items-center justify-center overflow-hidden">
            <img
              key={plate.image}
              src={`/projects/${plate.image}`}
              alt={`${project.title} — ${plate.label}`}
              className="max-h-full max-w-full object-contain p-4 sm:p-8 drop-shadow-[0_30px_60px_rgba(0,0,0,.55)]"
            />

            {idx > 0 && (
              <button
                onClick={prev}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white bg-white/5 hover:bg-[#c8102e] border border-white/10 transition-colors cursor-pointer"
                title="上一张 (←)"
              >
                <PrevIcon />
              </button>
            )}
            {idx < plates.length - 1 && (
              <button
                onClick={next}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white bg-white/5 hover:bg-[#c8102e] border border-white/10 transition-colors cursor-pointer"
                title="下一张 (→)"
              >
                <NextIcon />
              </button>
            )}

            {/* 缩略图浮层 */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-4 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                {plates.map((p, i) => (
                  <button
                    key={p.image}
                    onClick={() => setIdx(i)}
                    className={`relative w-14 h-[70px] border overflow-hidden bg-black transition-all cursor-pointer ${
                      i === idx
                        ? 'border-[#c8102e] opacity-100'
                        : 'border-white/15 opacity-50 hover:opacity-90'
                    }`}
                    title={p.label}
                  >
                    <img
                      src={`/projects/${p.image}`}
                      alt={p.code}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase pb-1">
                {plate.code} · {idx + 1}/{plates.length} · ←→ 翻页
              </span>
            </div>
          </div>

          {/* 说明栏 */}
          <aside
            className={`w-full md:w-[400px] shrink-0 flex-col min-h-0 bg-[#0d0d0f] md:border-l border-white/10 ${
              full ? 'hidden' : 'flex'
            }`}
          >
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c8102e]">
                {plate.label}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.9] text-white/60 font-light">
                {plate.caption}
              </p>

              {plate.points && (
                <ul className="mt-6 space-y-3">
                  {plate.points.map((pt, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-[1.8] text-white/75 font-light">
                      <span className="font-mono text-[10px] text-[#c8102e] pt-[4px] shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 pt-5 border-t border-white/10">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/30 mb-2">
                  CREDITS / 项目信息
                </p>
                <dl className="space-y-2.5">
                  {[
                    ['角色', project.role],
                    ['场地', project.site],
                    ['时间', project.year],
                    ['我的工作', project.scope.join(' · ')],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <dt className="w-[62px] shrink-0 font-mono text-[11px] text-white/30 pt-[1px]">{k}</dt>
                      <dd className="text-[12.5px] leading-relaxed text-white/60">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="shrink-0 px-5 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.14em] text-white/25 uppercase">
                {plates.length} PLATES · 完整图版
              </span>
              <button
                onClick={onClose}
                className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/40 hover:text-[#c8102e] transition-colors cursor-pointer"
              >
                关闭 ESC
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
