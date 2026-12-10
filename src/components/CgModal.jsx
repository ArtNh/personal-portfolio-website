import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const CloseIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const ArrowLeft = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ArrowRight = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function CgModal({ project, onClose, onPrev, onNext, hasPrev, hasNext, index, total }) {
  // null = 显示主视频/封面；否则显示选中的静帧
  const [activeStill, setActiveStill] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext, hasPrev, hasNext]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-6xl max-h-[90vh] flex flex-col md:flex-row bg-[#0b0b0c] border border-white/15 shadow-2xl overflow-hidden">
        {/* 四角裁切标 */}
        <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-white/20 z-30" />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-white/20 z-30" />
        <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-white/20 z-30" />
        <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-white/20 z-30" />

        {/* 关闭 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 bg-white/5 hover:bg-[#c8102e] border border-white/15 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="CLOSE / 关闭 (Esc)"
        >
          <CloseIcon />
        </button>

        {/* 左：影像 */}
        <div className="relative flex-1 min-h-[240px] md:min-h-0 bg-[#050506] flex items-center justify-center overflow-hidden">
          {activeStill ? (
            <img
              src={activeStill}
              alt={project.title}
              className="w-full h-full object-contain"
            />
          ) : project.video ? (
            <video
              key={project.video}
              src={project.video}
              poster={project.cover}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="w-full h-full object-contain"
            />
          ) : (
            <img
              src={project.cover}
              alt={project.title}
              className="w-full h-full object-contain"
            />
          )}

          {/* 媒体编号 */}
          <div className="absolute top-4 left-4 z-20 font-mono text-[11.5px] tracking-[0.2em] text-white/40 uppercase pointer-events-none">
            {project.code} / {activeStill ? 'STILL_VIEW' : project.video ? 'MOTION_VIEW' : 'STILL_VIEW'}
          </div>
        </div>

        {/* 右：文字 */}
        <div className="w-full md:w-[380px] flex flex-col bg-[#0b0b0c] border-t md:border-t-0 md:border-l border-white/10">
          <div className="flex-1 overflow-y-auto p-6 md:p-7">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center gap-1.5 border border-[#c8102e]/40 px-2 py-0.5">
                <span className="w-1 h-1 bg-[#c8102e]" />
                <span className="font-mono text-[11.5px] tracking-[0.15em] text-[#c8102e] uppercase">
                  {project.kindCn}
                </span>
              </span>
              <span className="font-mono text-[11.5px] tracking-[0.15em] text-white/30">
                {project.year} / {project.runtime}
              </span>
            </div>

            <h3 className="font-sans font-black text-2xl text-white tracking-tight leading-tight mb-1.5">
              {project.title}
            </h3>
            <p className="font-mono text-[11.5px] tracking-[0.2em] text-white/35 uppercase pb-5 border-b border-white/10 mb-5">
              {project.subtitle}
            </p>

            <div className="space-y-3.5 text-[13.5px] leading-relaxed font-light text-white/60">
              {project.description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {project.highlights?.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono text-[11.5px] tracking-[0.18em] text-[#c8102e] uppercase mb-3">
                  KEY_FRAMES / 画面要点
                </p>
                <ul className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] leading-relaxed text-white/50 font-light">
                      <span className="font-mono text-[12px] text-white/25 pt-px shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 静帧切换 */}
            {project.gallery?.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono text-[11.5px] tracking-[0.18em] text-white/35 uppercase mb-3">
                  STILLS / 其他帧
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setActiveStill(null)}
                    className={`relative aspect-video overflow-hidden border transition-colors cursor-pointer ${
                      activeStill === null ? 'border-[#c8102e]' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img src={project.cover} alt="cover" className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 left-1 font-mono text-[11px] text-white/70 bg-black/50 px-1">
                      MAIN
                    </span>
                  </button>
                  {project.gallery.map((src) => (
                    <button
                      key={src}
                      onClick={() => setActiveStill(src)}
                      className={`relative aspect-video overflow-hidden border transition-colors cursor-pointer ${
                        activeStill === src ? 'border-[#c8102e]' : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      <img src={src} alt="still" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 翻页 */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="p-2 border border-white/10 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="PREV / 上一件 (←)"
            >
              <ArrowLeft />
            </button>

            <span className="font-mono text-[12px] tracking-[0.2em] text-white/30">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>

            <button
              onClick={onNext}
              disabled={!hasNext}
              className="p-2 border border-white/10 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-20 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="NEXT / 下一件 (→)"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
